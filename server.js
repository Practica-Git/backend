const express = require('express');
const app = express();
const PORT = 3000;

// Middleware básico para leer JSON
app.use(express.json());

// Ruta inicial
app.get('/', (req, res) => {
    res.send('Servidor backend funcionando correctamente.');
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
