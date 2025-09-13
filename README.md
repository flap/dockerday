# Workshop Docker para Iniciantes

Este workshop apresenta os conceitos fundamentais do Docker através de exemplos práticos e sequenciais.

## Estrutura do Workshop

### [Passo 1: Primeiro Dockerfile](./passo-01-primeiro-dockerfile/README.md)
- Conceitos básicos
- Primeiro container simples
- Comandos essenciais

### [Passo 2: Aplicação Web Simples](./passo-02-aplicacao-web/README.md)
- Dockerfile para aplicação Node.js
- Exposição de portas
- Volumes básicos

### [Passo 3: Imagens Mínimas](./passo-03-imagens-minimas/README.md)
- Alpine Linux
- Redução do tamanho da imagem
- Comparação de tamanhos

### [Passo 4: Boas Práticas de Segurança](./passo-04-seguranca/README.md)
- Usuário não-root
- Scanning de vulnerabilidades
- Secrets e variáveis de ambiente

### [Passo 5: Multi-stage Build](./passo-05-multi-stage/README.md)
- Build otimizado
- Separação de dependências
- Imagem final limpa

### [Passo 6: Docker Compose](./passo-06-docker-compose/README.md)
- Múltiplos serviços
- Redes e volumes
- Orquestração básica

## Como usar este workshop

1. Clone este repositório
2. Navegue para cada pasta em sequência
3. Siga as instruções do README de cada passo
4. Execute os comandos práticos
5. Observe os resultados

## Pré-requisitos

- Docker instalado
- Terminal/linha de comando
- Editor de texto

## Comandos úteis durante o workshop

```bash
# Listar imagens
docker images

# Listar containers
docker ps -a

# Remover containers parados
docker container prune

# Remover imagens não utilizadas
docker image prune
```
