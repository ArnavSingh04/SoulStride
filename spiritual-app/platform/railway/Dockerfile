FROM pgvector/pgvector:pg17
ENV PGDATA=/var/lib/postgresql/data/pgdata POSTGRES_DB=soulstride_staging POSTGRES_USER=soulstride_migration POSTGRES_INITDB_ARGS="--auth-host=scram-sha-256"
COPY start.sh /usr/local/bin/soulstride-db
COPY pg_hba.conf /etc/soulstride-hba.conf
RUN sed -i 's/\r$//' /usr/local/bin/soulstride-db && chmod 755 /usr/local/bin/soulstride-db
ENTRYPOINT ["/usr/local/bin/soulstride-db"]
