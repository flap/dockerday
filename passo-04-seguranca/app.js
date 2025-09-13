const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const nodeEnv = process.env.NODE_ENV || 'development';

app.get('/', (req, res) => {
  res.json({
    message: 'Secure Docker App!',
    environment: nodeEnv,
    user: process.getuid ? process.getuid() : 'unknown'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.listen(port, () => {
  console.log(`Secure app rodando na porta ${port} em modo ${nodeEnv}`);
});
