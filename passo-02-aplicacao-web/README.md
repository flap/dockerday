# Passo 2: Aplicação Web Simples

## Objetivo
Criar uma aplicação web Node.js containerizada com exposição de portas.

## Conceitos Abordados
- COPY e ADD
- WORKDIR
- EXPOSE
- Mapeamento de portas
- Volumes básicos

## Exemplo Prático

### 1. Criar aplicação Node.js simples
Arquivo `app.js`:
```javascript
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello Docker World!');
});

app.listen(port, () => {
  console.log(`App rodando na porta ${port}`);
});
```

### 2. Criar package.json
```json
{
  "name": "docker-app",
  "version": "1.0.0",
  "main": "app.js",
  "dependencies": {
    "express": "^4.18.0"
  }
}
```

### 3. Build e execução
```bash
# Build da imagem
docker build -t web-app .

# Executar com mapeamento de porta
docker run -p 8080:3000 web-app

# Executar em background
docker run -d -p 8080:3000 --name minha-web-app web-app
```

### 4. Testar aplicação
```bash
curl http://localhost:8080
```

## Comandos Úteis
```bash
# Ver logs do container
docker logs minha-web-app

# Parar container
docker stop minha-web-app

# Iniciar container parado
docker start minha-web-app
```

## Próximo Passo
[Passo 3: Imagens Mínimas](../passo-03-imagens-minimas/README.md)
