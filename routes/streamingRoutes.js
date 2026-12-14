const express = require('express');
const router = express.Router();
const c = require('../controllers/streamingController');
const { cekAuth, cekRole } = require('../middlewares/auth');

// Route publik (hanya membaca data)
router.get('/', c.getAll);
router.get('/:id', c.getById);

// Route tulis memerlukan autentikasi; penghapusan khusus admin.
router.post('/', cekAuth, cekRole('user', 'admin'), c.create);
router.put('/:id', cekAuth, cekRole('user', 'admin'), c.update);
router.delete('/:id', cekAuth, cekRole('admin'), c.remove);

module.exports = router;