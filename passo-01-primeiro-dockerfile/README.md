# Passo 1: Primeiro Dockerfile

## Objetivo
Criar seu primeiro Dockerfile e entender os conceitos básicos do Docker.

## Conceitos Abordados
- O que é um Dockerfile
- Instruções básicas: FROM, RUN, CMD
- Build de imagem
- Execução de container

## Exemplo Prático

### 1. Analisar o Dockerfile
```dockerfile
FROM ubuntu:20.04
RUN apt-get update && apt-get install -y curl
CMD ["echo", "Meu primeiro container Docker!"]
```

### 2. Fazer o build da imagem
```bash
docker build -t meu-primeiro-container .
```

### 3. Executar o container
```bash
docker run meu-primeiro-container
```

### 4. Executar interativamente
```bash
docker run -it meu-primeiro-container /bin/bash
```

## Comandos Úteis
```bash
# Ver imagens criadas
docker images

# Ver containers em execução
docker ps

# Ver todos os containers
docker ps -a

# Remover container
docker rm <container_id>

# Remover imagem
docker rmi <image_name>
```

## Próximo Passo
[Passo 2: Aplicação Web Simples](../passo-02-aplicacao-web/README.md)
