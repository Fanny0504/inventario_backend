const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Pool } = require('pg');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Conexión a PostgreSQL con variables de entorno
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('Sistema de Inventario funcionando 🚀');
});

// CRUD de proveedores
app.get('/proveedores', async (req, res) => {
  const result = await pool.query('SELECT * FROM proveedores');
  res.json(result.rows);
});

app.post('/proveedores', async (req, res) => {
  const { nombre, telefono, producto_surtido } = req.body;
  const result = await pool.query(
    'INSERT INTO proveedores (nombre, telefono, producto_surtido) VALUES ($1,$2,$3) RETURNING *',
    [nombre, telefono, producto_surtido]
  );
  res.json(result.rows[0]);
});

app.get('/productos', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM productos');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('No se puede obtener /productos');
  }
});

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
