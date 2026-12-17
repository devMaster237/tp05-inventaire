FROM node:24-alpine AS check
ARG SERVICE
WORKDIR /app
COPY ${SERVICE}/server.mjs start.mjs ./
RUN node --check server.mjs && node --check start.mjs

FROM node:24-alpine AS runtime
WORKDIR /app
COPY --from=check /app/*.mjs ./
USER node
EXPOSE 3000
CMD ["node", "start.mjs"]