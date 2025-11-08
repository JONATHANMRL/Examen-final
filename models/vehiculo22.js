const pool = require('../config/mysql');

const table = 'vehiculo22';

// Helpers for column names with _22 suffix
const cols = {
  id: 'id_vehiculo_22',
  marca: 'marca_22',
  modelo: 'modelo_22',
  precio: 'precio_22',
  cantidad: 'cantidad_22'
};

async function findAll() {
  const [rows] = await pool.query(`SELECT * FROM ${table} ORDER BY ${cols.id} DESC`);
  return rows;
}

async function findById(id) {
  const [rows] = await pool.query(`SELECT * FROM ${table} WHERE ${cols.id} = ?`, [id]);
  return rows[0];
}

async function create({ marca_22, modelo_22, precio_22, cantidad_22 }) {
  const [result] = await pool.query(
    `INSERT INTO ${table} (${cols.marca}, ${cols.modelo}, ${cols.precio}, ${cols.cantidad}) VALUES (?, ?, ?, ?)`,
    [marca_22, modelo_22, precio_22, cantidad_22]
  );
  return result.insertId;
}

async function update(id, { marca_22, modelo_22, precio_22, cantidad_22 }) {
  const [result] = await pool.query(
    `UPDATE ${table} SET ${cols.marca}=?, ${cols.modelo}=?, ${cols.precio}=?, ${cols.cantidad}=? WHERE ${cols.id}=?`,
    [marca_22, modelo_22, precio_22, cantidad_22, id]
  );
  return result.affectedRows === 1;
}

async function remove(id) {
  const [result] = await pool.query(`DELETE FROM ${table} WHERE ${cols.id}=?`, [id]);
  return result.affectedRows === 1;
}

module.exports = {
  cols,
  findAll,
  findById,
  create,
  update,
  remove,
};
