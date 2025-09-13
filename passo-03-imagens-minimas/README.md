# Passo 3: Imagens Mínimas

## Objetivo
Reduzir o tamanho das imagens usando Alpine Linux e comparar diferentes abordagens.

## Conceitos Abordados
- Alpine Linux
- Otimização de tamanho
- Comparação de imagens base
- Limpeza de cache

## Exemplo Prático

### 1. Comparar tamanhos
```bash
# Build com Ubuntu (do passo anterior)
docker build -f Dockerfile.ubuntu -t web-app-ubuntu .

# Build com Alpine
docker build -f Dockerfile.alpine -t web-app-alpine .

# Comparar tamanhos
docker images | grep web-app
```

### 2. Executar ambas versões
```bash
# Ubuntu
docker run -p 8081:3000 web-app-ubuntu

# Alpine
docker run -p 8082:3000 web-app-alpine
```

## Resultados Esperados
- Ubuntu: ~900MB
- Alpine: ~150MB

## Boas Práticas
- Use Alpine quando possível
- Limpe cache após instalações
- Combine comandos RUN
- Remova arquivos desnecessários

## Comandos de Análise
```bash
# Ver histórico da imagem
docker history web-app-alpine

# Inspecionar imagem
docker inspect web-app-alpine
```

## Próximo Passo
[Passo 4: Boas Práticas de Segurança](../passo-04-seguranca/README.md)
