const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: false }));

app.get('/', (req, res) => res.render('index'));
app.get('/gallery', (req, res) => {
  const photos = ['images/placeholder.jpg','images/placeholder.jpg'];
  res.render('gallery', { photos });
});
app.get('/contact', (req, res) => res.render('contact'));
app.post('/contact', (req, res) => {
  console.log('Contact form:', req.body);
  res.render('contact', { sent: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on ${PORT}`));
