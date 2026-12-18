#!/bin/sh
# Upload build/ to the Apache host over FTPS.
#   sh deploy/lftp.sh              upload new and changed files (never deletes)
#   sh deploy/lftp.sh --dry-run    show what would be uploaded
#   sh deploy/lftp.sh --delete --dry-run   show what would be REMOVED from the server
#   sh deploy/lftp.sh --delete     also remove server files that are not in build/
# Old hashed files in assets/ stay on purpose, so pages a visitor already has open keep working.
# Prune with --delete now and then, after reading the dry run.
# --no-perms: new files get the server's normal permissions. Without it, a file that is
# private on this Mac (mode 600) goes up private too and the site answers 403 for it.
# assets/ goes up first, so a new index.html never points at files that are not there yet.
set -eu
for arg in "$@"; do
  case "$arg" in
    --dry-run|--delete) ;;
    *) echo "Unknown option: $arg" >&2; exit 1 ;;
  esac
done
cd "$(dirname "$0")/.."
[ -f build/index.html ] || { echo "build/index.html is missing. Run npm run build first." >&2; exit 1; }
X="--exclude-glob .well-known/ --exclude-glob cgi-bin/ --exclude-glob .DS_Store"
lftp -c "set ftp:ssl-force true; set ftp:ssl-protect-data true; open sombra.aserv.co.za; mirror --reverse --no-perms --verbose $* $X build/assets public_html/assets; mirror --reverse --no-perms --verbose $* $X build/ public_html/"
