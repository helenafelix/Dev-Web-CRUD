const Artista = require('../models/Artista');

const artistaController = {
  async listar(req, res) {
    try {
      const artistas = await Artista.findAll({ raw: true });
      res.render('artistas/listar', { artistas });
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao listar artistas');
    }
  },

  criarForm(req, res) {
    res.render('artistas/criar');
  },

  async criar(req, res) {
    try {
      const { nome, anoNascimento, foto, nomeArtistico, tecnicasAtuacao, emAtividade } = req.body;
      await Artista.create({
        nome,
        anoNascimento,
        foto,
        nomeArtistico,
        tecnicasAtuacao,
        emAtividade: emAtividade === 'on' || emAtividade === true || emAtividade === 'true'
      });
      res.redirect('/artistas');
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao criar artista');
    }
  },

  async detalhar(req, res) {
    try {
      const { id } = req.params;
      const artista = await Artista.findByPk(id, { raw: true });
      if (!artista) {
        return res.status(404).send('Artista não encontrado');
      }
      res.render('artistas/detalhar', { artista });
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao detalhar artista');
    }
  },

  async editarForm(req, res) {
    try {
      const { id } = req.params;
      const artista = await Artista.findByPk(id, { raw: true });
      if (!artista) {
        return res.status(404).send('Artista não encontrado');
      }
      res.render('artistas/editar', { artista });
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao carregar formulário de edição');
    }
  },

  async editar(req, res) {
    try {
      const { id } = req.params;
      const { nome, anoNascimento, foto, nomeArtistico, tecnicasAtuacao, emAtividade } = req.body;
      await Artista.update({
        nome,
        anoNascimento,
        foto,
        nomeArtistico,
        tecnicasAtuacao,
        emAtividade: emAtividade === 'on' || emAtividade === true || emAtividade === 'true'
      }, {
        where: { id }
      });
      res.redirect('/artistas');
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao atualizar artista');
    }
  },

  async excluir(req, res) {
    try {
      const { id } = req.params;
      await Artista.destroy({ where: { id } });
      res.redirect('/artistas');
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao excluir artista');
    }
  }
};

module.exports = artistaController;
