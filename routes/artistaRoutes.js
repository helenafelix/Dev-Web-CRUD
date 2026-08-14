const express = require('express');
const router = express.Router();
const artistaController = require('../controllers/artistaController');

router.get('/', artistaController.listar);
router.get('/novo', artistaController.criarForm);
router.post('/novo', artistaController.criar);
router.get('/:id', artistaController.detalhar);
router.get('/editar/:id', artistaController.editarForm);
router.post('/editar/:id', artistaController.editar);
router.post('/excluir/:id', artistaController.excluir);

module.exports = router;
