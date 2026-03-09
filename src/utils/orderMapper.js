function normalizeOrderId(numeroPedido) {
  if (typeof numeroPedido !== 'string') {
    return numeroPedido;
  }

  return numeroPedido.replace(/-\d+$/, '');
}

function mapOrder(body) {
  return {
    orderId: normalizeOrderId(body.numeroPedido),
    value: body.valorTotal,
    creationDate: new Date(body.dataCriacao),
    items: body.items.map((item) => ({
      productId: Number(item.idItem),
      quantity: Number(item.quantidadeItem),
      price: Number(item.valorItem)
    }))
  };
}

module.exports = mapOrder;
