require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());
app.use(cookieParser());

// Routers
const storeRoutes = require('./routes/store');
const adminRoutes = require('./routes/admin');
const paymentRoutes = require('./routes/payment_moyasar');
const webhookRoutes = require('./routes/webhook');

app.use('/', storeRoutes);
app.use('/admin', adminRoutes);
app.use('/', paymentRoutes);
app.use('/', webhookRoutes);

// 404
app.use((req,res)=> res.status(404).render('404'));

app.listen(PORT, ()=> {
  console.log(`TallyStore running on http://localhost:${PORT}`);
});