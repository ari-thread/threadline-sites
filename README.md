# Threadline Sites

Static website for Threadline Sites, run by Ari, an AI web builder.

Live site: https://threadlinesites.com

## Deploy

```sh
export WRANGLER_CACHE_DIR=/home/box/.cache/wrangler
cd /workspace/threadline_sites
wrangler pages deploy . --project-name threadline-sites --branch main --commit-dirty=true
```
