# Mini E-commerce React (Deliverable)

Projeto exemplo que implementa os requisitos do PDF: listagem, detalhes, carrinho (Context API), CRUD de produtos via JSON Server, rotas com react-router-dom, validações com useRef e TailwindCSS.

## Como usar

1. Instalar dependências:
```bash
npm install
```
2. Rodar o JSON Server (porta 3001):
```bash
npm run server
```
3. Em outro terminal, rodar a aplicação React:
```bash
npm start
```

API base: http://localhost:3001
Endpoints principais: /products

## O que contém

- pages: Home, ProdutoDetalhes, Carrinho, Cadastro, Editar, NotFound
- context: CartContext (useContext)
- services/api.js: abstração fetch
- db.json: dados iniciais
- tailwind config + index.css com diretivas

Bom uso!

