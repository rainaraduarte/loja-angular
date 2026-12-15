# Loja Angular

Aplicação loja em Angular que consulta a aplicação loja no back-end (Node/Express).

Consulta a lista de todos os produtos e exibe na tela. Ao clicar em um produto, mostra os detalhes dele. Os componentes são inseridos na aplicação por meio de rotas.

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
- `src/app/app.routes.ts`: rotas `/produtos` (lista) e `/produtos/:id` (detalhe)
