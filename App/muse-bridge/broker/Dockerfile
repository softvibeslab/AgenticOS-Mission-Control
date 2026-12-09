# Broker has Docker access: never expose this image publicly or to end-user networks.
FROM node:24-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends docker.io ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY broker/index.mjs broker/docker-runner.mjs broker/reconcile.mjs broker/server.mjs ./broker/
COPY hermes/worker-runner.mjs ./hermes/
ENV NODE_ENV=production
USER root
EXPOSE 8788
CMD ["node", "broker/server.mjs"]
