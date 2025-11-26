# ⚡ البدء السريع

دليل سريع لتشغيل المشروع في دقائق

---

## 📋 المتطلبات

تأكد من تثبيت:
- [Node.js](https://nodejs.org/) (v16+)
- npm (يأتي مع Node.js)

---

## 🚀 خطوات التشغيل

### 1️⃣ تثبيت Frontend

```bash
# في المجلد الرئيسي
npm install
```

### 2️⃣ تثبيت Backend

```bash
cd server
npm install
cd ..
```

### 3️⃣ تشغيل المشروع

افتح نافذتين Terminal:

**النافذة الأولى - Backend:**
```bash
cd server
npm run dev
```
✅ سيعمل على: http://localhost:5000

**النافذة الثانية - Frontend:**
```bash
npm run dev
```
✅ سيعمل على: http://localhost:5173

### 4️⃣ افتح المتصفح

انتقل إلى: **http://localhost:5173**

---

## 🎯 الخطوة التالية

1. جرّب إضافة مهمة جديدة
2. عدّل المهام الموجودة
3. اطّلع على ملف [`src/config/entityConfig.ts`](src/config/entityConfig.ts) لتخصيص الكيان

---

## ❓ مشاكل شائعة

### المنفذ 5000 مستخدم؟
عدّل `server/server.js` واستخدم منفذ آخر:
```javascript
const PORT = process.env.PORT || 3001;
```

### خطأ في الاتصال بالـ API؟
تأكد من تشغيل Backend قبل Frontend

### قاعدة البيانات فارغة؟
طبيعي! ابدأ بإضافة بيانات من الواجهة

---

**🎉 استمتع بالتطوير!**
