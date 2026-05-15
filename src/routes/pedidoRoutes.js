const express = require('express');

const router = express.Router();

const controller = require('../controllers/pedidoController');

router.post('/', controller.registrarPizza );
router.get('/lista', controller.listarPizza);

module.exports = router;