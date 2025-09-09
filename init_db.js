const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, 'tally.db');

const db = new sqlite3.Database(dbPath);

db.serialize(()=>{
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    role TEXT DEFAULT 'customer'
  );`);
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    slug TEXT UNIQUE,
    description TEXT,
    price_cents INTEGER,
    file_url TEXT,
    active INTEGER DEFAULT 1
  );`);
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_uuid TEXT UNIQUE,
    product_id INTEGER,
    email TEXT,
    amount_cents INTEGER,
    status TEXT DEFAULT 'pending',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );`);

  db.run(`INSERT OR IGNORE INTO users (email, password, role) VALUES ('admin@tallystore.local','admin123','admin');`);

  db.run(`INSERT OR IGNORE INTO products (id,title,slug,description,price_cents,file_url) VALUES
    (1,'كوبون اشتراك شهر','monthly-sub','اشتراك رقمي لمدة شهر يتم تسليمه عبر البريد بعد الدفع.',1900,'https://example.com/download/month1'),
    (2,'بطاقة شحن 50','card-50','بطاقة رقمية فئة 50 تُرسل كرمز.',5000,'https://example.com/redeem/50'),
    (3,'قالب جاهز','template-1','قالب ملفات رقمية للتنزيل المباشر.',2900,'https://example.com/files/template1.zip')
  ;`);
});

db.close();
console.log('Database initialized at data/tally.db');