# Stage 1: Build
FROM node:16-alpine AS builder

WORKDIR /app

COPY package.json ./
RUN npm install --only=production && npm cache clean --force

# Stage 2: Runtime
FROM node:16-alpine AS runtime

RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001

WORKDIR /app

# Copiar apenas node_modules do stage anterior
COPY --from=builder /app/node_modules ./node_modules
COPY --chown=nextjs:nodejs package.json app.js ./

USER nextjs

EXPOSE 3000

CMD ["node", "app.js"]
