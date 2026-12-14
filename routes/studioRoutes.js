const express = require('express');
const router = express.Router();
const c = require('../controllers/studioController');
const { cekAuth, cekRole } = require('../middlewares/auth');

router.get('/', c.getAll);
router.post('/', cekAuth, cekRole('admin'), c.create);
router.put('/:id', cekAuth, cekRole('admin'), c.update);
router.delete('/:id', cekAuth, cekRole('admin'), c.remove);

module.exports = router;
