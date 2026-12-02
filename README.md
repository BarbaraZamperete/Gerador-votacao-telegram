# Gerador e gerenciador de votações no Telegram

* clonar o repositorio
* rodar o comando npm install
* criar um arquivo ".env" na raiz (use ".env.example" como base) com:
  * `URL` - string de conexão do banco
  * `SESSION_SECRET` - string aleatória usada para assinar a sessão
  * `BOT_API_KEY` - chave compartilhada com o bot para acessar as rotas `/poll`, `/usuarios` e `/resultados`
  * `ADMIN_LOGIN` / `ADMIN_PASSWORD` - credenciais do usuário administrador (criado automaticamente no primeiro start, se ainda não existir)
* rodar o comando "npm run dev" ou "npm start" para iniciar o serviço
* o bot (pasta `BOT/`) precisa do seu próprio ".env" (veja `BOT/.env.example`) com `KEY_API` (token do Telegram) e `GROUP_ID`
* alternativa: `docker compose up -d --build` sobe o Mongo, o painel web, o Mongo Express e o bot juntos



## Pagina inicial:
### - todas as votações

## Gerenciar usuários áptos a votar:
### - adicionar numero e nome
### - remover numero e nome


### - não permitir numero repetido

## Gerenciar votações:
### - Criar nova votação:
#### > nome da votação
#### > descrição da votação
#### > data de inicio
#### > data de término
#### > status
#### > quantidade de votos favoráveis
#### > quantidade de votos contra
### - Editar uma votação:
#### > alterar nome
#### > alterar descrição
#### > alterar data de término

## Pagina de login do administrador
## Proteger rotas