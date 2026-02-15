#!/bin/sh
set -eu

if [ -z "${DOMAIN:-}" ]; then
  echo "DOMAIN is required (example: DOMAIN=app.example.com)."
  exit 1
fi

if [ -z "${CERTBOT_EMAIL:-}" ]; then
  echo "CERTBOT_EMAIL is required (example: CERTBOT_EMAIL=admin@example.com)."
  exit 1
fi

CERT_NAME="${CERTBOT_CERT_NAME:-ai-task-assistant}"

echo "Starting client container to serve ACME challenge..."
docker compose -f docker-compose.prod.yml up -d client

echo "Requesting Let's Encrypt certificate for ${DOMAIN}..."
docker compose -f docker-compose.prod.yml run --rm --entrypoint certbot certbot certonly \
  --webroot -w /var/www/certbot \
  --email "${CERTBOT_EMAIL}" \
  --agree-tos \
  --no-eff-email \
  -d "${DOMAIN}" \
  --cert-name "${CERT_NAME}" \
  --rsa-key-size 4096

echo "Reloading nginx to use the new certificate..."
docker compose -f docker-compose.prod.yml restart client

echo "Done. HTTPS should now be live for ${DOMAIN}."
