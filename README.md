# MovieStation:

Feito por: Afonso Eliseu 2224082 e Murillo Silva 2224099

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
