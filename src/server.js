import 'dotenv/config';
import dns from 'dns';
import mongoose from 'mongoose';
import app from './app.js';

dns.setServers(['8.8.8.8', '1.1.1.1']);

const PORT = process.env.PORT || 4000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB conectado');
    app.listen(PORT, () => console.log(`API en puerto ${PORT}`));
  })
  .catch((err) => {
    console.error('Error conectando a MongoDB', err);
    process.exit(1);
  });