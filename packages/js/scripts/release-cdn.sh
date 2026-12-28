#!/bin/sh

set -e

if [ -z "${HONEYBADGER_JS_S3_BUCKET}" ]; then
  echo "Error: please set HONEYBADGER_JS_S3_BUCKET"
  exit 1
fi

if [ -z "${HONEYBADGER_DISTRIBUTION_ID}" ]; then
  echo "Error: please set HONEYBADGER_DISTRIBUTION_ID"
  exit 1
fi

VERSION_INFO=$(cat package.json | jq '.version | capture("^(?<minor>[0-9]+.[0-9]+).[0-9]+((?<tag>-(alpha|beta|rc)).[0-9]+)?$")')
VERSION=$(echo $VERSION_INFO | jq -r '.minor')
TAG=$(echo $VERSION_INFO | jq -r '.tag')

if [ -z "${VERSION}" ]; then
  echo "Not a production version; skipping CDN upload."
  exit
fi

PREFIX=v$VERSION
if [ "$TAG" != "null" ] && [ ! -z "$TAG" ]; then
  PREFIX=$PREFIX$TAG
fi

aws s3 sync dist/browser/ s3://$HONEYBADGER_JS_S3_BUCKET/$PREFIX \
  --acl 'public-read' \
  --cache-control 'max-age=31536000' \
  --exclude '*' \
  --include 'honeybadger.js' \
  --include 'honeybadger.js.map'\
  --include 'honeybadger.min.js' \
  --include 'honeybadger.min.js.map' \
  --include 'honeybadger.ext.min.js' \
  --include 'honeybadger.ext.min.js.map' \
  --include 'honeybadger-feedback-form.js'

aws cloudfront create-invalidation --distribution-id $HONEYBADGER_DISTRIBUTION_ID --paths "/$PREFIX/*"

# purge bunny.net cache
curl --request GET \
     --url "https://api.bunny.net/purge?url=https%3A%2F%2Fjs.honeybadger.io%2F$PREFIX%2F%2A&async=false" \
     --header "AccessKey: $BUNNY_API_KEY" \
     --header 'accept: application/json'

# Also publish to an exact-version path (v6.17.4, or v7.0.0-beta.1 for a prerelease). People
# pin these files with SRI hashes, so an existing file is never replaced: re-running the script
# only fills in missing files. This runs last so that a problem here can't hold back the
# floating path above.
EXACT_PREFIX=v$(jq -r '.version' package.json)
TMP_DIR=$(mktemp -d)
trap 'rm -rf "$TMP_DIR"' EXIT
MISSING=""
DIFFERENT=""

# Check every file before uploading any, so one version never mixes files from two builds.
for FILE in \
  honeybadger.js \
  honeybadger.js.map \
  honeybadger.min.js \
  honeybadger.min.js.map \
  honeybadger.ext.min.js \
  honeybadger.ext.min.js.map \
  honeybadger-feedback-form.js
do
  KEY=$EXACT_PREFIX/$FILE

  if aws s3api get-object \
    --bucket "$HONEYBADGER_JS_S3_BUCKET" \
    --key "$KEY" \
    "$TMP_DIR/existing" > "$TMP_DIR/get.log" 2>&1
  then
    if cmp -s "dist/browser/$FILE" "$TMP_DIR/existing"; then
      echo "Already published: $KEY"
    else
      echo "::error::$KEY is already published and differs from this build."
      DIFFERENT=1
    fi
  elif grep -q NoSuchKey "$TMP_DIR/get.log"; then
    MISSING="$MISSING $FILE"
  else
    cat "$TMP_DIR/get.log" >&2
    exit 1
  fi
done

if [ -n "$DIFFERENT" ]; then
  echo "Nothing was changed at $EXACT_PREFIX/. Files missing there:${MISSING:- none}"
  exit 1
fi

for FILE in $MISSING; do
  case $FILE in
    *.map) CONTENT_TYPE=application/json ;;
    *) CONTENT_TYPE=text/javascript ;;
  esac

  # --if-none-match makes S3 itself refuse to replace a file.
  aws s3api put-object \
    --bucket "$HONEYBADGER_JS_S3_BUCKET" \
    --key "$EXACT_PREFIX/$FILE" \
    --body "dist/browser/$FILE" \
    --if-none-match '*' \
    --acl public-read \
    --cache-control 'max-age=31536000, immutable' \
    --content-type "$CONTENT_TYPE" > /dev/null
  echo "Uploaded $EXACT_PREFIX/$FILE"
done
