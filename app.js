const express = require('express');
const { engine } = require('express-handlebars');
const sequelize = require('./config/database');

const artistaRoutes = require('./routes/artistaRoutes');
const diretorRoutes = require('./routes/diretorRoutes');

const app = express();
const PORT = 3000;

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (req, res) => {
  res.render('index');
});

app.use('/artistas', artistaRoutes);
app.use('/diretores', diretorRoutes);

// Sincronizar banco de dados e iniciar servidor
sequelize.sync().then(() => {
  console.log('Banco de dados conectado e sincronizado.');
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
}).catch(err => {
  console.error('Erro ao conectar com o banco de dados:', err);
});
