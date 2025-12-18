const express = require('express');
const router = express.Router();
const pool = require('./config/database');

// GET semua data_dayeuh
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM data_dayeuh ORDER BY id DESC');
    res.json({ success: true, data: rows });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

// POST tambah data_dayeuh
router.post('/', async (req, res) => {
  try {
    const { judul, deskripsi } = req.body;
    if (!judul) return res.status(400).json({ success: false, error: 'Judul diperlukan' });
    const [result] = await pool.query(
      'INSERT INTO data_dayeuh (judul, deskripsi) VALUES (?, ?)',
      [judul, deskripsi]
    );
    res.status(201).json({ success: true, id: result.insertId, message: 'Data berhasil ditambahkan' });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

module.exports = router; 