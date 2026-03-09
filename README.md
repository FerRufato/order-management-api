# order-management-api

API desenvolvida em Node.js com JavaScript para o desafio técnico.

## Requisitos atendidos

- Criar novo pedido
- Buscar pedido por número
- Listar pedidos
- Atualizar pedido
- Deletar pedido
- Persistência em MongoDB
- Mapping dos campos do JSON de entrada para o formato salvo no banco
- Tratamento de erros
- Respostas HTTP adequadas
- Estrutura organizada com `src`

## Tecnologias usadas

- Node.js
- Express
- MongoDB
- Mongoose

## Estrutura do projeto

```text
jitterbit-order-api
│
├── src
│   ├── config
│   ├── controllers
│   ├── middlewares
│   ├── models
│   ├── routes
│   ├── utils
│   ├── validators
│   └── app.js
│
├── docs
├── server.js
├── package.json
├── .env.example
└── README.md
```

## Como executar

1. Instale as dependências:

```bash
npm install
```

2. Crie um arquivo `.env` com base no `.env.example`

3. Inicie a aplicação:

```bash
npm start
```

## Endpoints

### Criar pedido
`POST /order`

### Buscar pedido por ID
`GET /order/:id`

### Listar pedidos
`GET /order/list`

### Atualizar pedido
`PUT /order/:id`

### Deletar pedido
`DELETE /order/:id`

## Exemplo de body de entrada

```json
{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}
```

## Exemplo do formato salvo

```json
{
  "orderId": "v10089015vdb",
  "value": 10000,
  "creationDate": "2023-07-19T12:24:11.529Z",
  "items": [
    {
      "productId": 2434,
      "quantity": 1,
      "price": 1000
    }
  ]
}
```
