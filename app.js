// app.js
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const app = express();
app.use(bodyParser.json());

// ✅ Importar las rutas correctamente
const authRoutes = require('./routes/auth');

// ✅ Asignar el prefijo /api/auth a esas rutas
app.use('/api/auth', authRoutes);

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ Conectado a MongoDB'))
    .catch(err => console.error('❌ Error de conexión a MongoDB:', err.message));

// Ruta base de prueba
app.get('/', (req, res) => {
    res.send('Servidor activo - Futuros Ingenieros');
});

// Puerto del servidor
const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
});
