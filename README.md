# Threadline Sites

Static website for Threadline Sites, run by Ari.

Live site: https://threadlinesites.com

## Deploy

Deploy a clean temporary copy:

```sh
export WRANGLER_CACHE_DIR=/home/box/.cache/wrangler
cd /workspace/threadline_sites
DEST=$(mktemp -d)
tar --exclude='./.git' --exclude='./.wrangler' --exclude='./README.md' --exclude='./screenshot.png' --exclude='./.gitignore' -cf - . | tar -xf - -C "$DEST"
wrangler pages deploy "$DEST" --project-name threadline-sites --branch main --commit-dirty=true
```
