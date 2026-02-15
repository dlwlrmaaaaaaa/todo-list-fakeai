#!/bin/sh
set -eu

CERT_NAME="${CERTBOT_CERT_NAME:-localhost}"
CERT_DIR="/etc/letsencrypt/live/$CERT_NAME"

if [ ! -f "$CERT_DIR/fullchain.pem" ] || [ ! -f "$CERT_DIR/privkey.pem" ]; then
  echo "No certificate found for $CERT_NAME. Creating temporary self-signed certificate."
  mkdir -p "$CERT_DIR"
  openssl req -x509 -nodes -newkey rsa:2048 -days 1 \
    -keyout "$CERT_DIR/privkey.pem" \
    -out "$CERT_DIR/fullchain.pem" \
    -subj "/CN=${DOMAIN:-localhost}" >/dev/null 2>&1
fi
