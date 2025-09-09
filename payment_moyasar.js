const express = require('express');
const { v4: uuidv4 } = require('uuid');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const router = express.Router();
const db = new sqlite3.Database(path.join(__dirname,'..','data','tally.db'));

// إنشاء طلب (قبل التحويل للدفع)
router.post('/checkout/pay', (req,res)=>{
  const { product_id, email } = req.body;
  db.get('SELECT * FROM products WHERE id=?', [product_id], (err,product)=>{
    if(!product) return res.status(404).send('Product not found');
    const order_uuid = uuidv4();
    db.run('INSERT INTO orders (order_uuid, product_id, email, amount_cents, status) VALUES (?,?,?,?,?)',
      [order_uuid, product.id, email, product.price_cents, 'pending'], (e)=>{
        // ⚠️ هنا مكان إنشاء الفاتورة مع Moyasar (API) ثم إرجاع رابط الدفع
        // 1) إرسال طلب إنشاء Invoice عبر API (باستخدام MOYASAR_API_KEY)
        // 2) استلام رابط صفحة الدفع (Hosted Payment Page)
        // 3) إعادة توجيه العميل للرابط
        res.render('simulate_payment', {order_uuid, amount: product.price_cents, product});
      });
  });
});

module.exports = router;