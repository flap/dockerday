FROM node:16-alpine

# Criar usuário não-root
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001

WORKDIR /app

# Copiar e instalar dependências como root
COPY package.json .
RUN npm install --only=production && npm cache clean --force

# Copiar código da aplicação
COPY app.js .

# Mudar ownership para usuário não-root
RUN chown -R nextjs:nodejs /app
USER nextjs

EXPOSE 3000

CMD ["node", "app.js"]
