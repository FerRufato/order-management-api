const Order = require('../models/Order');
const mapOrder = require('../utils/orderMapper');
const validateOrderBody = require('../validators/orderValidator');

async function createOrder(req, res, next) {
  try {
    const errors = validateOrderBody(req.body);

    if (errors.length > 0) {
      return res.status(400).json({ message: 'Dados inválidos.', errors });
    }

    const mappedOrder = mapOrder(req.body);

    const existingOrder = await Order.findOne({ orderId: mappedOrder.orderId });
    if (existingOrder) {
      return res.status(409).json({
        message: 'Já existe um pedido com esse orderId.'
      });
    }

    const createdOrder = await Order.create(mappedOrder);

    return res.status(201).json(createdOrder);
  } catch (error) {
    return next(error);
  }
}

async function getOrderById(req, res, next) {
  try {
    const { id } = req.params;
    const order = await Order.findOne({ orderId: id });

    if (!order) {
      return res.status(404).json({
        message: 'Pedido não encontrado.'
      });
    }

    return res.status(200).json(order);
  } catch (error) {
    return next(error);
  }
}

async function listOrders(req, res, next) {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    return res.status(200).json(orders);
  } catch (error) {
    return next(error);
  }
}

async function updateOrder(req, res, next) {
  try {
    const errors = validateOrderBody(req.body);

    if (errors.length > 0) {
      return res.status(400).json({ message: 'Dados inválidos.', errors });
    }

    const { id } = req.params;
    const mappedOrder = mapOrder(req.body);

    const updatedOrder = await Order.findOneAndUpdate(
      { orderId: id },
      mappedOrder,
      { new: true, runValidators: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({
        message: 'Pedido não encontrado para atualização.'
      });
    }

    return res.status(200).json(updatedOrder);
  } catch (error) {
    return next(error);
  }
}

async function deleteOrder(req, res, next) {
  try {
    const { id } = req.params;

    const deletedOrder = await Order.findOneAndDelete({ orderId: id });

    if (!deletedOrder) {
      return res.status(404).json({
        message: 'Pedido não encontrado para exclusão.'
      });
    }

    return res.status(200).json({
      message: 'Pedido deletado com sucesso.'
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createOrder,
  getOrderById,
  listOrders,
  updateOrder,
  deleteOrder
};
