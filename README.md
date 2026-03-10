# Order-Management-API

API REST para gerenciamento de pedidos desenvolvida em **Node.js +
Express**, utilizando **MongoDB Atlas** para persistência de dados.

Este projeto foi desenvolvido como parte de um **teste técnico**,
implementando operações CRUD para pedidos e realizando o mapeamento dos
dados recebidos pela API para o formato armazenado no banco de dados.

------------------------------------------------------------------------

# Tecnologias utilizadas

-   Node.js
-   Express
-   MongoDB Atlas
-   Mongoose
-   Postman
-   Dotenv

------------------------------------------------------------------------

# Estrutura do projeto

    src
    ├── config
    │ └── database.js
    ├── controllers
    │ └── orderController.js
    ├── models
    │ └── orderModel.js
    ├── routes
    │ └── orderRoutes.js
    ├── utils
    │ └── orderMapper.js
    ├── validators
    │ └── orderValidator.js

    server.js

------------------------------------------------------------------------

# Funcionalidades implementadas

A API permite:

-   Criar pedidos
-   Buscar pedido por ID
-   Listar pedidos
-   Atualizar pedidos
-   Deletar pedidos

------------------------------------------------------------------------

# Mapeamento de dados

Os dados recebidos pela API são transformados antes de serem armazenados
no banco.

  Entrada API      Banco de Dados
  ---------------- ----------------
  numeroPedido     orderId
  valorTotal       value
  dataCriacao      creationDate
  idItem           productId
  quantidadeItem   quantity
  valorItem        price

------------------------------------------------------------------------

# Executando o projeto

## 1 Clonar o repositório

    git clone <URL_DO_REPOSITORIO>

## 2 Entrar na pasta do projeto

    cd order-management-api

## 3 Instalar dependências

    npm install

## 4 Configurar variáveis de ambiente

Criar arquivo `.env`

    PORT=3000
    MONGO_URL=sua_string_de_conexao_mongodb

Exemplo de conexão MongoDB Atlas:

    mongodb+srv://usuario:senha@cluster.mongodb.net/jitterbit_orders

------------------------------------------------------------------------

## 5 Executar aplicação

    npm start

Servidor iniciará em:

    http://localhost:3000

------------------------------------------------------------------------

# Endpoints da API

## Criar pedido

POST

    /order

Exemplo de body:

``` json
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

------------------------------------------------------------------------

## Buscar pedido por ID

GET

    /order/:id

Exemplo:

    /order/v10089015vdb

------------------------------------------------------------------------

## Listar pedidos

GET

    /order/list

------------------------------------------------------------------------

## Atualizar pedido

PUT

    /order/:id

------------------------------------------------------------------------

## Deletar pedido

DELETE

    /order/:id

------------------------------------------------------------------------

# Testes realizados no Postman

A API foi testada utilizando **Postman**, validando a criação e
recuperação dos pedidos.

![Teste Postman](docs/postman-test.png)

------------------------------------------------------------------------

# Persistência no MongoDB Atlas

Os pedidos criados são armazenados no MongoDB Atlas.

Banco:

    jitterbit_orders

Collection:

    orders

![MongoDB Atlas](docs/mongodb-data.png)

------------------------------------------------------------------------

# Exemplo de documento salvo

``` json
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
  ],
  "createdAt": "2026-03-09T23:01:06.010Z",
  "updatedAt": "2026-03-09T23:01:06.010Z"
}
```

------------------------------------------------------------------------

# Validações implementadas

Antes de salvar um pedido são verificadas:

-   presença dos campos obrigatórios
-   estrutura do array de itens
-   tipos de dados

Isso evita inconsistências no banco de dados.

------------------------------------------------------------------------

# Arquitetura da API

A API foi organizada em camadas para melhorar manutenção e
escalabilidade.

-   Routes → definição das rotas
-   Controllers → regras de negócio
-   Models → estrutura dos dados no MongoDB
-   Validators → validação de entrada
-   Utils / Mapper → transformação dos dados

------------------------------------------------------------------------

# Autor

Fernanda Rufato
