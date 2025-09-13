# Passo 5: Multi-stage Build

## Objetivo
Criar builds otimizados usando multi-stage para separar dependências de build e runtime.

## Conceitos Abordados
- Multi-stage builds
- Separação de build e runtime
- Otimização de tamanho final
- Cópia seletiva entre stages

## Exemplo Prático

### 1. Build da aplicação
```bash
docker build -t multi-stage-app .
```

### 2. Comparar com build simples
```bash
# Build simples (para comparação)
docker build -f Dockerfile.simple -t simple-app .

# Comparar tamanhos
docker images | grep -E "(multi-stage-app|simple-app)"
```

### 3. Executar aplicação
```bash
docker run -p 8080:3000 multi-stage-app
```

## Vantagens do Multi-stage
- ✅ Imagem final menor
- ✅ Sem dependências de build no runtime
- ✅ Mais seguro (menos ferramentas na imagem final)
- ✅ Build reproduzível

## Análise de Tamanho
```bash
# Ver camadas da imagem
docker history multi-stage-app

# Comparar tamanhos
docker images --format "table {{.Repository}}\t{{.Tag}}\t{{.Size}}"
```

## Casos de Uso
- Aplicações compiladas (Go, Rust, Java)
- Aplicações com build step (React, Angular)
- Aplicações que precisam de ferramentas específicas para build

## Próximo Passo
[Passo 6: Docker Compose](../passo-06-docker-compose/README.md)
