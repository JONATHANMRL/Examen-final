const Vehiculo22 = require('../models/vehiculo22');

// List & home
async function index(req, res) {
  try {
    const vehiculos = await Vehiculo22.findAll();
    res.render('index22', { vehiculos, cols: Vehiculo22.cols });
  } catch (err) {
    res.status(500).send('Error al listar: ' + err.message);
  }
}

// Show create form handled in index22 view

async function store(req, res) {
  try {
    const { marca_22, modelo_22, precio_22, cantidad_22 } = req.body;
    await Vehiculo22.create({ marca_22, modelo_22, precio_22, cantidad_22 });
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Error al guardar: ' + err.message);
  }
}

async function editForm(req, res) {
  try {
    const v = await Vehiculo22.findById(req.params.id);
    if (!v) return res.status(404).send('No encontrado');
    res.render('vehiculo22', { v, cols: Vehiculo22.cols });
  } catch (err) {
    res.status(500).send('Error al cargar edición: ' + err.message);
  }
}

async function update(req, res) {
  try {
    const ok = await Vehiculo22.update(req.params.id, req.body);
    if (!ok) return res.status(404).send('No se actualizó');
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Error al actualizar: ' + err.message);
  }
}

async function destroy(req, res) {
  try {
    await Vehiculo22.remove(req.params.id);
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Error al eliminar: ' + err.message);
  }
}

async function show(req, res) {
  try {
    const v = await Vehiculo22.findById(req.params.id);
    if (!v) return res.status(404).send('No encontrado');
    res.render('show22', { v, cols: Vehiculo22.cols });
  } catch (err) {
    res.status(500).send('Error al mostrar: ' + err.message);
  }
}

module.exports = { index, store, editForm, update, destroy, show };
