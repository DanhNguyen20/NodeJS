const express = require('express');
const path = require('path');
const sachRoutes = require('./Routes/sachRoutes');
const { ghiNhatKy } = require('./middlewares/ghiNhatKy');
const { xuLyLoi, khongTimThay } = require('./middlewares/xuLyLoi');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'Views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(ghiNhatKy);

app.get('/', (req, res) => res.redirect('/sach'));
app.use('/sach', sachRoutes);

app.use(khongTimThay);
app.use(xuLyLoi);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Ung dung Quan ly sach dang chay tai http://localhost:${PORT}`);
});
