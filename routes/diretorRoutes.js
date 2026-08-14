const express = require('express');
const router = express.Router();
const diretorController = require('../controllers/diretorController');

router.get('/', diretorController.listar);
router.get('/novo', diretorController.criarForm);
router.post('/novo', diretorController.criar);
router.get('/:id', diretorController.detalhar);
router.get('/editar/:id', diretorController.editarForm);
router.post('/editar/:id', diretorController.editar);
router.post('/excluir/:id', diretorController.excluir);

module.exports = router;
