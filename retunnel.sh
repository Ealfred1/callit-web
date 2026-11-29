#!/usr/bin/env bash
# Recover callit.my/v1 when the Cloudflare quick tunnel dies.
# Restarts the tunnel on the VPS, reads its new address, points the Vercel
# proxy at it and redeploys. Run from this folder: ./retunnel.sh
set -euo pipefail
cd "$(dirname "$0")"
VPS=eric@62.171.156.198
echo "Restarting the tunnel on the VPS..."
ssh "$VPS" '~/.local/share/pnpm/pm2 restart callit-tunnel >/dev/null'
NEW=""
for i in $(seq 1 30); do
  NEW=$(ssh "$VPS" 'grep -o "https://[a-z0-9-]*\.trycloudflare\.com" ~/.pm2/logs/callit-tunnel-error.log | tail -1')
  OLD=$(grep -o 'https://[a-z0-9-]*\.trycloudflare\.com' vercel.json | head -1)
  [ -n "$NEW" ] && [ "$NEW" != "$OLD" ] && break
  sleep 2
done
[ "$NEW" != "$OLD" ] || { echo "Tunnel address did not change; check pm2 logs on the VPS."; exit 1; }
echo "New tunnel: $NEW"
for i in $(seq 1 20); do
  [ "$(curl -s -o /dev/null -m 8 -w '%{http_code}' "$NEW/health")" = 200 ] && break
  sleep 3
done
sed -i '' "s#https://[a-z0-9-]*\.trycloudflare\.com#$NEW#" vercel.json
node build.mjs >/dev/null
(cd dist && vercel deploy --prod --yes --scope erics-projects-47ffa994 | tail -1)
echo "Check: $(curl -s -o /dev/null -m 20 -w '%{http_code}' https://callit.my/v1/categories) from https://callit.my/v1/categories"
