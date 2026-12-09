# Isolated per-member Hermes worker prototype. Official versioned distribution,
# pinned to its immutable multi-arch registry digest. No operator profile or secrets.
FROM nousresearch/hermes-agent:v0.23.1@sha256:276d44685c65c0cb2a25f190b63c65c8906f9dc76486fb1c05ae71b5826bda08
USER root
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts
COPY muse-hermes-tool.mjs ./
COPY hermes/config.yaml /opt/data/config.yaml
RUN chown -R 10000:10000 /opt/data && chmod 0700 /opt/data && chmod 0600 /opt/data/config.yaml
ENV HERMES_HOME=/opt/data HOME=/opt/data
USER 10000:10000
ENTRYPOINT []
CMD ["sleep", "infinity"]
