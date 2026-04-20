const express = require('express');
const router = express.Router();

const productos = [
  { id: 1, nombre: 'Laptop Pro',        precio: 1299.99, categoria: 'Electrónica', stock: 15 },
  { id: 2, nombre: 'Mouse Inalámbrico', precio:   29.99, categoria: 'Electrónica', stock: 50 },
  { id: 3, nombre: 'Teclado Mecánico',  precio:   89.99, categoria: 'Electrónica', stock: 30 },
  { id: 4, nombre: 'Monitor 4K',        precio:  499.99, categoria: 'Electrónica', stock: 10 },
  { id: 5, nombre: 'Auriculares BT',    precio:   59.99, categoria: 'Audio',       stock: 25 },
];

// GET /productos — devuelve la lista completa
router.get('/', (req, res) => {
  res.json({ servicio: 'products', total: productos.length, data: productos });
});

// GET /productos/:id — devuelve un producto por id
router.get('/:id', (req, res) => {
  const producto = productos.find((p) => p.id === parseInt(req.params.id));
  if (!producto) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  res.json({ servicio: 'products', data: producto });
});

module.exports = router;
