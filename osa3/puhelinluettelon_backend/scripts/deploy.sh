#!/usr/bin/env bash
# Build the production image locally, ship it to the VPS and restart the app.
#
# Usage: scripts/deploy.sh
# Env:   DEPLOY_HOST (default root@5.61.88.243)
#        DEPLOY_SSH  extra ssh options, e.g. "-S ~/.ssh/cm-vps" to reuse a control socket
set -euo pipefail

HOST="${DEPLOY_HOST:-root@5.61.88.243}"
# shellcheck disable=SC2206
SSH=(ssh ${DEPLOY_SSH:-} "$HOST")
IMAGE=puhelinluettelo:latest
REMOTE_DIR=/opt/puhelinluettelo
DOMAIN=puhelinluettelo.jssa.fi

cd "$(dirname "$0")/.."

echo "==> Building $IMAGE"
docker build -t "$IMAGE" .

echo "==> Shipping image to $HOST"
docker save "$IMAGE" | gzip | "${SSH[@]}" 'gunzip | docker load'

echo "==> Installing config"
"${SSH[@]}" "mkdir -p $REMOTE_DIR && cat > $REMOTE_DIR/compose.yaml" < deploy/compose.yaml
"${SSH[@]}" 'cat > /etc/nginx/sites-available/puhelinluettelo' < deploy/nginx-puhelinluettelo.conf
"${SSH[@]}" 'ln -sf /etc/nginx/sites-available/puhelinluettelo /etc/nginx/sites-enabled/puhelinluettelo && nginx -t && systemctl reload nginx'

echo "==> Restarting app"
"${SSH[@]}" "cd $REMOTE_DIR && docker compose up -d --remove-orphans && docker image prune -f"

echo "==> Checking"
for _ in $(seq 1 20); do
	if "${SSH[@]}" "curl -fsS -o /dev/null -H 'Host: $DOMAIN' http://127.0.0.1/api/persons"; then
		echo "OK: https://$DOMAIN"
		exit 0
	fi
	sleep 1
done
echo "App did not respond; check: ssh $HOST 'cd $REMOTE_DIR && docker compose logs'" >&2
exit 1
