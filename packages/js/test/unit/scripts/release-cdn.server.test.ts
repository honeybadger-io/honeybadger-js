import { spawnSync } from 'child_process'
import { createHash } from 'crypto'
import * as fs from 'fs'
import * as os from 'os'
import * as path from 'path'

// Runs the release scripts against stubbed `aws`, `curl` and `gh` commands. The bucket is a
// local directory, which the `curl` stub also serves as https://js.honeybadger.io.

const SCRIPTS = path.resolve(__dirname, '../../../scripts')

const JS_FILES = [
  'honeybadger.js',
  'honeybadger.min.js',
  'honeybadger.ext.min.js',
  'honeybadger-feedback-form.js',
]
const FILES = [
  ...JS_FILES,
  'honeybadger.js.map',
  'honeybadger.min.js.map',
  'honeybadger.ext.min.js.map',
]

const AWS_STUB = `#!/bin/bash
echo "aws $*" >> "$STUB_LOG"
command="$1 $2"
[ "$command" = "$STUB_FAIL" ] && { echo "An error occurred (AccessDenied)" >&2; exit 254; }
case "$command" in
  "s3 sync")
    dest="$STUB_BUCKET/\${4#s3://test-bucket/}"
    mkdir -p "$dest"
    while [ $# -gt 0 ]; do
      [ "$1" = "--include" ] && cp "dist/browser/$2" "$dest/"
      shift
    done
    ;;
  "s3api put-object")
    shift 2
    while [ $# -gt 0 ]; do
      case "$1" in
        --key) key="$2" ;;
        --body) body="$2" ;;
        --if-none-match) conditional="$2" ;;
      esac
      shift 2
    done
    if [ "$conditional" = "*" ] && [ -e "$STUB_BUCKET/$key" ]; then
      echo "An error occurred (PreconditionFailed) when calling the PutObject operation: At least one of the pre-conditions you specified did not hold" >&2
      exit 254
    fi
    mkdir -p "$(dirname "$STUB_BUCKET/$key")"
    cp "$body" "$STUB_BUCKET/$key"
    ;;
  "s3api get-object")
    shift 2
    while [ $# -gt 1 ]; do
      [ "$1" = "--key" ] && key="$2"
      shift 2
    done
    [ -e "$STUB_BUCKET/$key" ] || { echo "An error occurred (NoSuchKey)" >&2; exit 254; }
    cp "$STUB_BUCKET/$key" "$1"
    ;;
  "cloudfront create-invalidation") ;;
  *) echo "unexpected: aws $*" >&2; exit 99 ;;
esac
`

const CURL_STUB = `#!/bin/bash
echo "curl $*" >> "$STUB_LOG"
while [ $# -gt 0 ]; do
  case "$1" in
    --output) output="$2" ;;
    https://js.honeybadger.io/*) key="\${1#https://js.honeybadger.io/}" ;;
  esac
  shift
done
[ -z "$key" ] && exit 0
[ -e "$STUB_BUCKET/$key" ] || exit 22
cp "$STUB_BUCKET/$key" "$output"
[ -n "$STUB_CDN_ALTERS" ] && echo "// altered" >> "$output"
exit 0
`

const GH_STUB = `#!/bin/bash
echo "gh $*" >> "$STUB_LOG"
case "$1 $2" in
  "release view") cat "$STUB_NOTES" ;;
  "release edit")
    while [ $# -gt 0 ]; do
      [ "$1" = "--notes-file" ] && cp "$2" "$STUB_NOTES"
      shift
    done
    ;;
  *) echo "unexpected: gh $*" >&2; exit 99 ;;
esac
`

describe('CDN release scripts', () => {
  let root: string
  let bucket: string
  let notes: string
  let log: string

  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'release-cdn-'))
    bucket = path.join(root, 'bucket')
    notes = path.join(root, 'notes.md')
    log = path.join(root, 'commands.log')
    fs.mkdirSync(bucket)
    fs.mkdirSync(path.join(root, 'bin'))
    fs.mkdirSync(path.join(root, 'package/dist/browser'), { recursive: true })
    fs.writeFileSync(notes, '### Bug Fixes\n\n* **js:** something\n')
    fs.writeFileSync(log, '')
    for (const [name, source] of [['aws', AWS_STUB], ['curl', CURL_STUB], ['gh', GH_STUB]]) {
      fs.writeFileSync(path.join(root, 'bin', name), source, { mode: 0o755 })
    }
    build('6.17.4')
  })

  afterEach(() => {
    fs.rmSync(root, { recursive: true, force: true })
  })

  function build(version: string, marker = version) {
    fs.writeFileSync(path.join(root, 'package/package.json'), JSON.stringify({ version }))
    for (const file of FILES) {
      fs.writeFileSync(path.join(root, 'package/dist/browser', file), `// ${file} ${marker}\n`)
    }
    fs.writeFileSync(path.join(root, 'package/dist/browser/honeybadger.d.ts'), '')
  }

  function run(script: string, env: Record<string, string> = {}) {
    const result = spawnSync(path.join(SCRIPTS, script), [], {
      cwd: path.join(root, 'package'),
      encoding: 'utf-8',
      env: {
        PATH: `${path.join(root, 'bin')}:${process.env.PATH}`,
        HONEYBADGER_JS_S3_BUCKET: 'test-bucket',
        HONEYBADGER_DISTRIBUTION_ID: 'test-distribution',
        BUNNY_API_KEY: 'test-key',
        GH_TOKEN: 'test-token',
        STUB_BUCKET: bucket,
        STUB_NOTES: notes,
        STUB_LOG: log,
        ...env,
      },
    })
    return { status: result.status, output: `${result.stdout}${result.stderr}` }
  }

  const read = (key: string) => fs.readFileSync(path.join(bucket, key), 'utf-8')
  const list = (prefix: string) => fs.readdirSync(path.join(bucket, prefix)).sort()
  const commands = () => fs.readFileSync(log, 'utf-8')
  const sri = (content: string) => `sha384-${createHash('sha384').update(content).digest('base64')}`

  describe('release-cdn.sh', () => {
    it('uploads a first release to the floating and exact-version paths', () => {
      expect(run('release-cdn.sh')).toMatchObject({ status: 0 })

      expect(list('v6.17')).toEqual([...FILES].sort())
      expect(list('v6.17.4')).toEqual([...FILES].sort())
      expect(commands()).toContain('--paths /v6.17/*')
      expect(commands()).toContain('js.honeybadger.io%2Fv6.17%2F%2A')
    })

    it('uploads public, long-lived objects with the right content types', () => {
      run('release-cdn.sh')

      const puts = commands().split('\n').filter(line => line.startsWith('aws s3api put-object'))
      expect(puts).toHaveLength(FILES.length)
      for (const put of puts) {
        expect(put).toContain('--acl public-read')
        expect(put).toContain('max-age=31536000')
        expect(put).toContain(`--content-type ${/\.map /.test(put) ? 'application/json' : 'text/javascript'}`)
      }
    })

    it('succeeds when the same build is released again', () => {
      run('release-cdn.sh')
      expect(run('release-cdn.sh')).toMatchObject({ status: 0 })
      expect(list('v6.17.4')).toEqual([...FILES].sort())
    })

    it('fills in the files missing from a partial upload', () => {
      run('release-cdn.sh')
      fs.unlinkSync(path.join(bucket, 'v6.17.4/honeybadger.min.js'))
      fs.unlinkSync(path.join(bucket, 'v6.17.4/honeybadger.js.map'))

      expect(run('release-cdn.sh')).toMatchObject({ status: 0 })
      expect(list('v6.17.4')).toEqual([...FILES].sort())
    })

    it('adds nothing to an exact version whose existing files differ, but still updates the floating path', () => {
      run('release-cdn.sh')
      fs.unlinkSync(path.join(bucket, 'v6.17.4/honeybadger-feedback-form.js'))
      build('6.17.4', 'rebuilt')
      fs.writeFileSync(log, '')

      const { status, output } = run('release-cdn.sh')

      expect(status).toBe(1)
      expect(output).toMatch(/::error::.*v6\.17\.4\/honeybadger\.min\.js/)
      expect(read('v6.17.4/honeybadger.min.js')).toBe('// honeybadger.min.js 6.17.4\n')
      expect(list('v6.17.4')).not.toContain('honeybadger-feedback-form.js')
      expect(read('v6.17/honeybadger.min.js')).toContain('rebuilt')
      expect(commands()).toContain('api.bunny.net/purge')
    })

    it('keeps earlier exact versions when a patch replaces the floating files', () => {
      run('release-cdn.sh')
      build('6.17.5')
      expect(run('release-cdn.sh')).toMatchObject({ status: 0 })

      expect(read('v6.17/honeybadger.min.js')).toContain('6.17.5')
      expect(read('v6.17.5/honeybadger.min.js')).toContain('6.17.5')
      expect(read('v6.17.4/honeybadger.min.js')).toContain('6.17.4')
    })

    it('uses the full version as the exact path of a prerelease', () => {
      build('7.0.0-beta.2')
      expect(run('release-cdn.sh')).toMatchObject({ status: 0 })
      expect(fs.readdirSync(bucket).sort()).toEqual(['v7.0-beta', 'v7.0.0-beta.2'])
    })

    it('fails when it cannot check for existing files', () => {
      const { status, output } = run('release-cdn.sh', { STUB_FAIL: 's3api get-object' })
      expect(status).not.toBe(0)
      expect(output).toContain('AccessDenied')
      expect(commands()).not.toContain('put-object')
    })

    it('fails when an upload fails', () => {
      const { status, output } = run('release-cdn.sh', { STUB_FAIL: 's3api put-object' })
      expect(status).not.toBe(0)
      expect(output).toContain('AccessDenied')
    })

    it('skips versions that are not released to the CDN', () => {
      build('7.0.0-canary.1')
      expect(run('release-cdn.sh')).toMatchObject({ status: 0 })
      expect(commands()).toBe('')
    })
  })

  describe('publish-sri.sh', () => {
    it('adds the hashes of the published files to the release notes', () => {
      run('release-cdn.sh')
      expect(run('publish-sri.sh')).toMatchObject({ status: 0 })

      const body = fs.readFileSync(notes, 'utf-8')
      expect(body).toContain('* **js:** something')
      for (const file of JS_FILES) {
        const url = `https://js.honeybadger.io/v6.17.4/${file}`
        expect(body).toContain(`| [${file}](${url}) | \`${sri(`// ${file} 6.17.4\n`)}\` |`)
      }
      expect(commands()).toContain('gh release edit @honeybadger-io/js@6.17.4')
    })

    it('hashes the published files, not a rebuild that differs', () => {
      run('release-cdn.sh')
      build('6.17.4', 'rebuilt')
      expect(run('publish-sri.sh')).toMatchObject({ status: 0 })
      expect(fs.readFileSync(notes, 'utf-8')).toContain(sri('// honeybadger.min.js 6.17.4\n'))
    })

    it('leaves notes that already have the hashes alone', () => {
      run('release-cdn.sh')
      run('publish-sri.sh')
      const body = fs.readFileSync(notes, 'utf-8')
      fs.writeFileSync(log, '')

      expect(run('publish-sri.sh')).toMatchObject({ status: 0 })
      expect(fs.readFileSync(notes, 'utf-8')).toBe(body)
      expect(commands()).not.toContain('gh release edit')
    })

    it('fails when the notes already list different hashes', () => {
      run('release-cdn.sh')
      run('publish-sri.sh')
      const body = fs.readFileSync(notes, 'utf-8')
      fs.writeFileSync(path.join(bucket, 'v6.17.4/honeybadger.min.js'), 'overwritten')

      const { status, output } = run('publish-sri.sh')
      expect(status).toBe(1)
      expect(output).toContain('::error::')
      expect(fs.readFileSync(notes, 'utf-8')).toBe(body)
    })

    it('fails when the notes list the right hashes for the wrong files', () => {
      run('release-cdn.sh')
      run('publish-sri.sh')
      const [a, b] = ['honeybadger.js', 'honeybadger.min.js'].map(file => sri(`// ${file} 6.17.4\n`))
      const body = fs.readFileSync(notes, 'utf-8')
      fs.writeFileSync(notes, body.replace(a, 'swap').replace(b, a).replace('swap', b))

      expect(run('publish-sri.sh').status).toBe(1)
    })

    it('fails without touching the notes when hashing fails', () => {
      run('release-cdn.sh')
      fs.writeFileSync(path.join(root, 'bin/openssl'), `#!/bin/bash
[ "$1" = "dgst" ] && exit 1
exec "$(PATH="\${PATH#*:}" command -v openssl)" "$@"
`, { mode: 0o755 })
      expect(run('publish-sri.sh').status).not.toBe(0)
      expect(commands()).not.toContain('gh release edit')
    })

    it('fails when the CDN serves different bytes than the bucket holds', () => {
      run('release-cdn.sh')
      const { status, output } = run('publish-sri.sh', { STUB_CDN_ALTERS: '1' })
      expect(status).toBe(1)
      expect(output).toContain('::error::')
      expect(commands()).not.toContain('gh release edit')
    })

    it('fails without touching the notes when a file is missing', () => {
      run('release-cdn.sh')
      fs.unlinkSync(path.join(bucket, 'v6.17.4/honeybadger.ext.min.js'))
      expect(run('publish-sri.sh').status).not.toBe(0)
      expect(commands()).not.toContain('gh release')
    })

    it.each(['7.0.0-rc.1', '7.0.0-beta12'])('uses the full version for prerelease %s', (version) => {
      build(version)
      run('release-cdn.sh')
      expect(run('publish-sri.sh')).toMatchObject({ status: 0 })
      expect(fs.readFileSync(notes, 'utf-8')).toContain(`/v${version}/honeybadger.min.js`)
      expect(commands()).toContain(`gh release edit @honeybadger-io/js@${version}`)
    })

    it('skips versions that are not released to the CDN', () => {
      build('7.0.0-canary.1')
      expect(run('publish-sri.sh')).toMatchObject({ status: 0 })
      expect(commands()).toBe('')
    })
  })
})
