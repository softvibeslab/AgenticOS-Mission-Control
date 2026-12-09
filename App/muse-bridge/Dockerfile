FROM node:24-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends chromium ca-certificates fonts-liberation && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts
COPY server.mjs muse-chat.mjs network-policy.mjs ./
RUN mkdir -p /data && chown node:node /data && chmod 0700 /data

ENV NODE_ENV=production CHROME_EXECUTABLE=/usr/bin/chromium MUSE_PROFILE_ROOT=/data MUSE_BRIDGE_LISTEN_HOST=0.0.0.0 HOME=/tmp XDG_CONFIG_HOME=/tmp/.config XDG_CACHE_HOME=/tmp/.cache
USER node
EXPOSE 8789
CMD ["node", "server.mjs"]
