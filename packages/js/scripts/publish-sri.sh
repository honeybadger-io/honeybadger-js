#!/bin/sh

# Adds the Subresource Integrity (SRI) hashes of the current version's browser files to its
# GitHub release notes. Run it after release-cdn.sh; it is safe to run again.
#
# The hashes are computed from the published files, never from dist/, because a rebuild of the
# same version may differ.

set -e

if [ -z "${HONEYBADGER_JS_S3_BUCKET}" ]; then
  echo "Error: please set HONEYBADGER_JS_S3_BUCKET"
  exit 1
fi

# Same pattern as release-cdn.sh
VERSION=$(jq -r '.version | select(test("^[0-9]+.[0-9]+.[0-9]+(-(alpha|beta|rc).[0-9]+)?$"))' package.json)

if [ -z "${VERSION}" ]; then
  echo "Not a production version; skipping SRI hashes."
  exit
fi

TAG=@honeybadger-io/js@$VERSION
HEADING='### Subresource Integrity (SRI)'
TMP_DIR=$(mktemp -d)
trap 'rm -rf "$TMP_DIR"' EXIT

for FILE in honeybadger.min.js honeybadger.js honeybadger.ext.min.js honeybadger-feedback-form.js; do
  KEY=v$VERSION/$FILE
  URL=https://js.honeybadger.io/$KEY

  aws s3api get-object --bucket "$HONEYBADGER_JS_S3_BUCKET" --key "$KEY" "$TMP_DIR/stored" > /dev/null
  curl --fail --silent --show-error --retry 5 --retry-delay 5 --retry-all-errors --output "$TMP_DIR/served" "$URL"

  if ! cmp -s "$TMP_DIR/stored" "$TMP_DIR/served"; then
    echo "::error::$URL does not match the file in the bucket. No SRI hashes were published."
    exit 1
  fi

  # Not a pipe, which would hide a failed digest
  openssl dgst -sha384 -binary "$TMP_DIR/served" > "$TMP_DIR/digest"
  HASH=$(openssl base64 -A -in "$TMP_DIR/digest")
  echo "| [$FILE]($URL) | \`sha384-$HASH\` |" >> "$TMP_DIR/rows"
done

gh release view "$TAG" --json body --jq .body > "$TMP_DIR/notes"

if grep -qF "$HEADING" "$TMP_DIR/notes"; then
  while read -r ROW; do
    if ! grep -qF "$ROW" "$TMP_DIR/notes"; then
      echo "::error::The $TAG release notes list different SRI hashes than the published files have. Published files must never change."
      exit 1
    fi
  done < "$TMP_DIR/rows"
  echo "The $TAG release notes already have the SRI hashes."
  exit
fi

# shellcheck disable=SC2016 # the backticks are Markdown
{
  echo
  echo "$HEADING"
  echo
  echo '| File | `integrity` |'
  echo '| --- | --- |'
  cat "$TMP_DIR/rows"
} >> "$TMP_DIR/notes"
gh release edit "$TAG" --notes-file "$TMP_DIR/notes"
echo "Added the SRI hashes to the $TAG release notes."
