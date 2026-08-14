const Diretor = require('../models/Diretor');

const diretorController = {
  async listar(req, res) {
    try {
      const diretores = await Diretor.findAll({ raw: true });
      res.render('diretores/listar', { diretores });
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao listar diretores');
    }
  },

  criarForm(req, res) {
    res.render('diretores/criar');
  },

  async criar(req, res) {
    try {
      const { nome, anoNascimento, emAtividade } = req.body;
      await Diretor.create({
        nome,
        anoNascimento,
        emAtividade: emAtividade === 'on' || emAtividade === true || emAtividade === 'true'
      });
      res.redirect('/diretores');
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao criar diretor');
    }
  },

  async detalhar(req, res) {
    try {
      const { id } = req.params;
      const diretor = await Diretor.findByPk(id, { raw: true });
      if (!diretor) {
        return res.status(404).send('Diretor não encontrado');
      }
      res.render('diretores/detalhar', { diretor });
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao detalhar diretor');
    }
  },

  async editarForm(req, res) {
    try {
      const { id } = req.params;
      const diretor = await Diretor.findByPk(id, { raw: true });
      if (!diretor) {
        return res.status(404).send('Diretor não encontrado');
      }
      res.render('diretores/editar', { diretor });
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao carregar formulário de edição');
    }
  },

  async editar(req, res) {
    try {
      const { id } = req.params;
      const { nome, anoNascimento, emAtividade } = req.body;
      await Diretor.update({
        nome,
        anoNascimento,
        emAtividade: emAtividade === 'on' || emAtividade === true || emAtividade === 'true'
      }, {
        where: { id }
      });
      res.redirect('/diretores');
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao atualizar diretor');
    }
  },

  async excluir(req, res) {
    try {
      const { id } = req.params;
      await Diretor.destroy({ where: { id } });
      res.redirect('/diretores');
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao excluir diretor');
    }
  }
};

module.exports = diretorController;
