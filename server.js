// Backend mínimo con Express
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Ruta de ejemplo
app.get('/api/saludo', (req, res) => {
  res.json({ mensaje: 'Hola desde el backend' });
});

app.listen(PORT, () => {
  console.log(`Backend escuchando en http://localhost:${PORT}`);
});
