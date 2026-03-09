function errorHandler(error, req, res, next) {
  console.error(error);

  if (error && error.name === 'ValidationError') {
    return res.status(400).json({
      message: 'Erro de validação.',
      error: error.message
    });
  }

  if (error && error.code === 11000) {
    return res.status(409).json({
      message: 'Registro duplicado.'
    });
  }

  return res.status(500).json({
    message: 'Erro interno no servidor.',
    error: error.message
  });
}

module.exports = errorHandler;
