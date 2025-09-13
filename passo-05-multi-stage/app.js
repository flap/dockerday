const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.json({
    message: 'Multi-stage Docker Build!',
    timestamp: new Date().toISOString(),
    nodeVersion: process.version
  });
});

app.listen(port, () => {
  console.log(`Multi-stage app rodando na porta ${port}`);
});
