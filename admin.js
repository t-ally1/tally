const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const router = express.Router();
const db = new sqlite3.Database(path.join(__dirname,'..','data','tally.db'));

// naive auth (demo)
router.get('/', (req,res)=> res.render('admin_login'));
router.post('/login', (req,res)=>{
  const {email,password} = req.body;
  db.get('SELECT * FROM users WHERE email=? AND password=? AND role="admin"', [email,password], (err,row)=>{
    if(!row) return res.render('admin_login', {error: 'بيانات الدخول غير صحيحة'});
    res.render('admin_dashboard');
  });
});

module.exports = router;