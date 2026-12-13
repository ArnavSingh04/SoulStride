#!/bin/sh
set -eu
umask 077
test -n "$SS_SERVER_CERT" && test -n "$SS_SERVER_KEY" && test -n "$POSTGRES_PASSWORD" || exit 2
mkdir -p /run/sg
printf '%s' "$SS_SERVER_CERT" | base64 -d > /run/sg/server.crt
printf '%s' "$SS_SERVER_KEY" | base64 -d > /run/sg/server.key
unset SS_SERVER_KEY SS_SERVER_CERT
chown -R postgres:postgres /run/sg
chmod 600 /run/sg/server.key
exec /usr/local/bin/docker-entrypoint.sh postgres \
 -c hba_file=/etc/soulstride-hba.conf -c ssl=on -c ssl_min_protocol_version=TLSv1.2 \
 -c ssl_cert_file=/run/sg/server.crt -c ssl_key_file=/run/sg/server.key \
 -c max_connections=30 -c shared_buffers=32MB -c work_mem=2MB \
 -c log_statement=none -c log_parameter_max_length_on_error=0 -c log_min_error_statement=panic \
 -c max_wal_size=128MB -c min_wal_size=32MB -c password_encryption=scram-sha-256
