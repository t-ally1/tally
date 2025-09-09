# TallyStore (Custom Minimal E‑commerce)

متجر مبرمج بسيط لبيع **منتجات رقمية** (أكواد/روابط تنزيل/اشتراكات) مع لوحة إدارة خفيفة ومسار دفع جاهز للربط مع **Moyasar** لاحقًا.

## المتطلبات
- Node.js 18+
- npm

## التشغيل محليًا
```bash
npm install
npm run db:init
npm start
```
ثم افتح: http://localhost:3000

## حساب المدير الافتراضي
- البريد: admin@tallystore.local
- كلمة المرور: admin123

> **تنبيه**: هذا مشروع تعليمي كبداية. قبل الإطلاق الفعلي أضف الحماية، وإرسال الإيميلات، وتفعيل HTTPS، وإعداد Webhooks.

## الربط مع Moyasar (مكان مخصص)
- ملف `.env` يحوي: `MOYASAR_API_KEY`, `MOYASAR_PUBLISHABLE_KEY`, `BASE_URL`
- مسار إنشاء الفاتورة: `routes/payment_moyasar.js` (قالب جاهز)
- مسار Webhook: `/webhook/moyasar` (تحديث حالة الطلب بعد الدفع)
