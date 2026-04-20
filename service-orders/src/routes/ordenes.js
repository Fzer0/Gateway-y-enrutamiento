const express = require('express');
const router = express.Router();

const ordenes = [
  { id: 1, usuarioId: 1, productoId: 2, cantidad: 2, total:   59.98, estado: 'completada' },
  { id: 2, usuarioId: 2, productoId: 1, cantidad: 1, total: 1299.99, estado: 'pendiente'  },
  { id: 3, usuarioId: 3, productoId: 3, cantidad: 1, total:   89.99, estado: 'enviada'    },
  { id: 4, usuarioId: 1, productoId: 4, cantidad: 1, total:  499.99, estado: 'completada' },
  { id: 5, usuarioId: 4, productoId: 5, cantidad: 2, total:  119.98, estado: 'pendiente'  },
];

// GET /ordenes — devuelve la lista completa
router.get('/', (req, res) => {
  res.json({ servicio: 'orders', total: ordenes.length, data: ordenes });
});

// GET /ordenes/:id — devuelve una orden por id
router.get('/:id', (req, res) => {
  const orden = ordenes.find((o) => o.id === parseInt(req.params.id));
  if (!orden) {
    return res.status(404).json({ error: 'Orden no encontrada' });
  }
  res.json({ servicio: 'orders', data: orden });
});

module.exports = router;
