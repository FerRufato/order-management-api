function validateOrderBody(body) {
  const errors = [];

  if (!body || typeof body !== 'object') {
    errors.push('O body da requisição é obrigatório.');
    return errors;
  }

  if (!body.numeroPedido || typeof body.numeroPedido !== 'string') {
    errors.push('O campo numeroPedido é obrigatório e deve ser string.');
  }

  if (body.valorTotal === undefined || typeof body.valorTotal !== 'number') {
    errors.push('O campo valorTotal é obrigatório e deve ser number.');
  }

  if (!body.dataCriacao || isNaN(new Date(body.dataCriacao).getTime())) {
    errors.push('O campo dataCriacao é obrigatório e deve ser uma data válida.');
  }

  if (!Array.isArray(body.items) || body.items.length === 0) {
    errors.push('O campo items é obrigatório e deve possuir pelo menos 1 item.');
  } else {
    body.items.forEach((item, index) => {
      if (!item.idItem) {
        errors.push(`O item ${index + 1} precisa ter idItem.`);
      }

      if (item.quantidadeItem === undefined || typeof item.quantidadeItem !== 'number') {
        errors.push(`O item ${index + 1} precisa ter quantidadeItem do tipo number.`);
      }

      if (item.valorItem === undefined || typeof item.valorItem !== 'number') {
        errors.push(`O item ${index + 1} precisa ter valorItem do tipo number.`);
      }
    });
  }

  return errors;
}

module.exports = validateOrderBody;
