# Passo 4: Boas Práticas de Segurança

## Objetivo
Implementar práticas de segurança essenciais em containers Docker.

## Conceitos Abordados
- Usuário não-root
- Scanning de vulnerabilidades
- Secrets e variáveis de ambiente
- Princípio do menor privilégio

## Exemplo Prático

### 1. Criar usuário não-root
O Dockerfile cria um usuário específico para executar a aplicação.

### 2. Usar variáveis de ambiente
```bash
# Executar com variáveis de ambiente
docker run -e NODE_ENV=production -e API_KEY=secret123 -p 8080:3000 secure-app
```

### 3. Scanning de vulnerabilidades
```bash
# Instalar trivy (se não tiver)
# brew install trivy (macOS)
# apt-get install trivy (Ubuntu)

# Fazer scan da imagem
trivy image secure-app
```

### 4. Verificar usuário
```bash
# Verificar se está rodando como usuário não-root
docker exec -it <container_id> whoami
```

## Boas Práticas Implementadas
- ✅ Usuário não-root
- ✅ Variáveis de ambiente para configuração
- ✅ Imagem base atualizada
- ✅ Dependências mínimas
- ✅ Não exposição de informações sensíveis

## Comandos de Segurança
```bash
# Executar container read-only
docker run --read-only -p 8080:3000 secure-app

# Limitar recursos
docker run --memory=512m --cpus=0.5 -p 8080:3000 secure-app

# Executar sem privilégios
docker run --user 1000:1000 -p 8080:3000 secure-app
```

## Próximo Passo
[Passo 5: Multi-stage Build](../passo-05-multi-stage/README.md)
