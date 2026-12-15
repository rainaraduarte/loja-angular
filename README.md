# Loja Angular

Back-end em Node/Express e front-end em Angular que lista produtos e mostra os detalhes de cada um.

## Back-end (`loja-backend-i4m26`)

```
cd loja-backend-i4m26
npm install
node loja.ts
```

Roda em http://localhost:3000

- `GET /produtos`: todos os produtos
- `GET /produtos/:id`: um produto pelo id

## Front-end (`loja-frontend`)

```
cd loja-frontend
npm install
npx ng serve
```

Abra http://localhost:4200

- `src/app/services/produto.ts`: serviço que conversa com o back-end
- `src/app/components/lista-produtos`: lista todos os produtos
- `src/app/components/detalhe-produto`: mostra os detalhes do produto clicado
