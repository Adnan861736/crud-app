# 🔧 Backend API - قالب CRUD

Backend API مبني على **Node.js + Express + SQLite**

---

## 📦 التثبيت

```bash
npm install
```

---

## 🚀 التشغيل

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

الخادم سيعمل على: `http://localhost:5000`

---

## 🗄️ قاعدة البيانات

يستخدم المشروع **SQLite** كقاعدة بيانات محلية. سيتم إنشاء ملف `database.sqlite` تلقائياً عند تشغيل الخادم.

### الجداول المتاحة

1. **tasks** - جدول المهام
2. **contacts** - جدول جهات الاتصال
3. **products** - جدول المنتجات

---

## 🌐 API Endpoints

جميع المسارات تبدأ بـ `/api/`

### البنية العامة

```
GET    /api/{entity}      - جلب جميع السجلات
GET    /api/{entity}/:id  - جلب سجل واحد
POST   /api/{entity}      - إنشاء سجل جديد
PUT    /api/{entity}/:id  - تحديث سجل
DELETE /api/{entity}/:id  - حذف سجل
```

حيث `{entity}` يمكن أن يكون: `tasks`, `contacts`, `products`

---

## 📝 أمثلة

### إنشاء مهمة
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "مهمة جديدة",
    "description": "وصف المهمة",
    "status": "قيد الانتظار",
    "priority": "عالية",
    "dueDate": "2024-12-31"
  }'
```

### جلب جميع المهام
```bash
curl http://localhost:5000/api/tasks
```

### تحديث مهمة
```bash
curl -X PUT http://localhost:5000/api/tasks/{id} \
  -H "Content-Type: application/json" \
  -d '{
    "status": "مكتملة"
  }'
```

### حذف مهمة
```bash
curl -X DELETE http://localhost:5000/api/tasks/{id}
```

---

## 🔧 إضافة كيان جديد

1. **أضف الجدول في [`database.js`](database.js)**:
```javascript
db.run(`
  CREATE TABLE IF NOT EXISTS my_entity (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    createdAt TEXT NOT NULL
  )
`);
```

2. **أضف المسار في [`server.js`](server.js)**:
```javascript
app.use('/api/my-entity', createCrudRoutes('my_entity'));
```

---

## 📊 بنية قاعدة البيانات

### مثال: جدول المهام
```sql
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT,
  priority TEXT,
  dueDate TEXT,
  createdAt TEXT NOT NULL
)
```

---

## 🛡️ الأمان

- استخدام CORS للتحكم في الوصول
- التحقق من صحة البيانات المدخلة (يُنصح بإضافة middleware للتحقق)
- معالجة الأخطاء بشكل آمن

---

## 🐛 معالجة الأخطاء

جميع الأخطاء يتم إرجاعها بتنسيق JSON:

```json
{
  "error": "رسالة الخطأ"
}
```

أكواد الحالة:
- `200` - نجح
- `201` - تم الإنشاء
- `404` - غير موجود
- `500` - خطأ في الخادم

---

## 📚 المكتبات المستخدمة

- **express** - إطار عمل الخادم
- **cors** - السماح بطلبات Cross-Origin
- **sqlite3** - قاعدة البيانات
- **body-parser** - معالجة JSON
- **uuid** - توليد معرفات فريدة
- **nodemon** - إعادة تشغيل تلقائية (للتطوير)

---

**✅ جاهز للاستخدام!**
