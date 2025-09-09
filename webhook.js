const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const router = express.Router();
const db = new sqlite3.Database(path.join(__dirname,'..','data','tally.db'));

// Webhook استقبال إشعار الدفع من Moyasar
router.post('/webhook/moyasar', (req,res)=>{
  // TODO: تحقق من التوقيع الأمني وتحديث حالة الطلب
  const { order_uuid, status } = req.body; // افتراضي
  if(!order_uuid) return res.status(400).send('bad payload');
  db.run('UPDATE orders SET status=? WHERE order_uuid=?', [status || 'paid', order_uuid], (e)=>{
    res.json({ok:true});
  });
});

module.exports = router;