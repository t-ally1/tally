const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const router = express.Router();
const db = new sqlite3.Database(path.join(__dirname,'..','data','tally.db'));

router.get('/', (req,res)=>{
  db.all('SELECT id, title, slug, description, price_cents FROM products WHERE active=1', [], (err,rows)=>{
    res.render('home', {products: rows || []});
  });
});

router.get('/product/:slug', (req,res)=>{
  db.get('SELECT * FROM products WHERE slug=? AND active=1', [req.params.slug], (err,row)=>{
    if(!row) return res.status(404).render('404');
    res.render('product', {p: row});
  });
});

router.post('/cart/add', (req,res)=>{
  const { product_id, email } = req.body;
  db.get('SELECT * FROM products WHERE id=?', [product_id], (err,row)=>{
    if(!row) return res.status(404).send('Product not found');
    res.render('checkout', {p: row, email: email || ''});
  });
});

module.exports = router;