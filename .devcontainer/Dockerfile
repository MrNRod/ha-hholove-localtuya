# Node is available with both `docker compose` and VS Code (no editor-only feature).
FROM node:22-bookworm-slim AS node
FROM mcr.microsoft.com/devcontainers/python:3.14

COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
    && ln -s /usr/local/lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx
