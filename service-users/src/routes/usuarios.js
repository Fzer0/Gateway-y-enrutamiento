const express = require('express');
const router = express.Router();

const usuarios = [
  { id: 1, nombre: 'Ana García',       email: 'ana@example.com',    rol: 'admin'      },
  { id: 2, nombre: 'Carlos López',     email: 'carlos@example.com', rol: 'usuario'    },
  { id: 3, nombre: 'María Rodríguez',  email: 'maria@example.com',  rol: 'usuario'    },
  { id: 4, nombre: 'Juan Martínez',    email: 'juan@example.com',   rol: 'moderador'  },
];

// GET /usuarios — devuelve la lista completa
router.get('/', (req, res) => {
  res.json({ servicio: 'users', total: usuarios.length, data: usuarios });
});

// GET /usuarios/:id — devuelve un usuario por id
router.get('/:id', (req, res) => {
  const usuario = usuarios.find((u) => u.id === parseInt(req.params.id));
  if (!usuario) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }
  res.json({ servicio: 'users', data: usuario });
});

module.exports = router;
