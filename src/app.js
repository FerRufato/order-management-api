const express = require('express');
const orderRoutes = require('./routes/orderRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  return res.status(200).json({
    message: 'API de pedidos Jitterbit funcionando.',
    endpoints: {
      create: 'POST /order',
      getById: 'GET /order/:id',
      list: 'GET /order/list',
      update: 'PUT /order/:id',
      delete: 'DELETE /order/:id'
    }
  });
});

app.use('/order', orderRoutes);

app.use((req, res) => {
  return res.status(404).json({
    message: 'Rota não encontrada.'
  });
});

app.use(errorHandler);

module.exports = app;
