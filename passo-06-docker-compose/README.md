# Passo 6: Docker Compose

## Objetivo
Orquestrar múltiplos serviços usando Docker Compose com aplicação web e banco de dados.

## Conceitos Abordados
- Docker Compose
- Múltiplos serviços
- Redes internas
- Volumes persistentes
- Variáveis de ambiente

## Exemplo Prático

### 1. Subir todos os serviços
```bash
docker-compose up -d
```

### 2. Ver logs
```bash
# Todos os serviços
docker-compose logs

# Serviço específico
docker-compose logs web
```

### 3. Testar aplicação
```bash
curl http://localhost:3000
curl http://localhost:3000/users
```

### 4. Acessar banco de dados
```bash
docker-compose exec db psql -U postgres -d myapp
```

## Estrutura dos Serviços
- **web**: Aplicação Node.js na porta 3000
- **db**: PostgreSQL na porta 5432
- **redis**: Cache Redis na porta 6379

## Comandos Úteis
```bash
# Parar todos os serviços
docker-compose down

# Rebuild e restart
docker-compose up --build

# Ver status dos serviços
docker-compose ps

# Executar comando em serviço
docker-compose exec web npm test

# Ver volumes
docker volume ls
```

## Volumes e Persistência
- Dados do PostgreSQL persistem em volume nomeado
- Código da aplicação é montado para desenvolvimento
- Logs são coletados centralmente

## Redes
- Todos os serviços estão na mesma rede interna
- Comunicação entre serviços por nome do serviço
- Apenas a aplicação web é exposta externamente
