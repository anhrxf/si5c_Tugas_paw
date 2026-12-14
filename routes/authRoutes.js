const express = require('express');
const router = express.Router();
const c = require('../controllers/authController');
const { cekAuth } = require('../middlewares/auth');

router.post('/register', c.register);
router.post('/login', c.login);
router.get('/me', cekAuth, c.me);

module.exports = router;