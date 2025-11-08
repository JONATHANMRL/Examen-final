const express = require('express');
const router = express.Router();
const c = require('../controllers/vehiculo22Controller');

// Home + listado
router.get('/', c.index);

// Crear
router.post('/vehiculo22', c.store);

// Editar
router.get('/vehiculo22/:id/edit', c.editForm);
router.put('/vehiculo22/:id', c.update);

// Eliminar
router.delete('/vehiculo22/:id', c.destroy);

// Mostrar detalle
router.get('/vehiculo22/:id', c.show);

module.exports = router;
