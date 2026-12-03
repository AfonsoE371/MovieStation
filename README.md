# MovieStation:

Feito por: Afonso Eliseu 2224082 e Murillo Silva 2224099
Tema: Website que permite registar filmes já vistos

## Setup

Abrir um terminal gitbash e navegar para a pasta Client e depois navegar novamente para a pasta e após isso usar no terminal o comando npm install vite, após isso usar o comando 
npm run dev para poder abrir a app. Para a parte do server abrir um outro terminal gitbash e executar o comando npm install cors, após isso executar o comando node --watch server.js.
Com esses 2 terminais abertos a app está funcional.

## API

URL Base: `http://localhost:3000`

### Item
```json
{ "id": 1, "name": "John Wick", "genre": "Ação", "year": 2014 }
```
- `name`: texto, obrigatório
- `genre`: um de `Ação`, `Comédia`, `Drama`, `Sci-Fi`, `Terror`,`Romance`, obrigatório
- `year`: número ≥ 0
- `Description`: texto não obrigatório 
- `id`: número, criado pelo server

### GET /api/filmes
Devolve a lista de filmes.
- **200** → `[ { item }, { item }, ... ]`

### POST /api/filmes
Recebe `{ "name", "genre", "year", "Description" }` (sem id).
- **201** → o item criado, com `id`
- **400** → `{ "error": "mensagem" }` se faltar nome ou género, ou se year < 0. Não guarda.

### DELETE /api/filmes/:id
- **204** → apagado (sem corpo)
- **404** → `{ "error": "Filme não encontrado" }`

## Avaliação do colega

Devido a termos decidido dividir as nossas tarefas por servidor(Murillo) e app(Afonso Eliseu) faremos uma avaliação com base no desempenho do nosso colega.

Revisao de Murillo para Afonso

A funcionalidade permite visualizar os filmes guardados na API e apresentá-los numa lista na nossa aplicação chamada MovieStation.
Também permite pesquisar filmes pelo nome e filtrar a lista por género.
Uma das coisas bem feitas é a atualização automática da lista quando um filme é adicionado ou eliminado, assim como o tratamento de erros.
Gostei também da organização do código, com componentes separados para o formulário e para cada item da lista.
Uma coisa que mudaria seria adicionar mais opções de pesquisa e filtros, como pesquisar por data de lançamento ou duração do filme.

