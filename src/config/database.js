const mongoose = require('mongoose');

async function connectDatabase() {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/jitterbit_orders';
    await mongoose.connect(uri);
    console.log('MongoDB conectado com sucesso.');
  } catch (error) {
    console.error('Erro ao conectar no MongoDB:', error.message);
    process.exit(1);
  }
}

module.exports = connectDatabase;
