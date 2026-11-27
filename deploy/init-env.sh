#!/bin/sh
set -eu
cd "$(dirname "$0")"
if [ -e .env.prod ]; then
  printf '%s\n' '.env.prod already exists; keeping existing credentials.'
  exit 0
fi
command -v openssl >/dev/null 2>&1 || { printf '%s\n' 'Install openssl first.' >&2; exit 1; }
umask 077
cat > .env.prod <<EOF
IMAGE_TAG=latest
SITE_ADDRESS=borziydog.space
ADMIN_ADDRESS=admin.borziydog.space
ADMIN_ORIGIN=https://admin.borziydog.space
PUBLIC_ORIGINS=https://borziydog.space
COOKIE_SECURE=true
POSTGRES_PASSWORD=$(openssl rand -hex 32)
ACCESS_TOKEN_SECRET=$(openssl rand -hex 48)
REFRESH_TOKEN_SECRET=$(openssl rand -hex 48)
INITIAL_ADMIN_LOGIN=alex
INITIAL_ADMIN_PASSWORD=$(openssl rand -hex 20)
EOF
printf '%s\n' 'Created .env.prod with random credentials. Keep it private.'
