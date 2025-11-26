# 🚀 قالب CRUD قابل لإعادة الاستخدام

قالب شامل لإنشاء تطبيقات إدارة البيانات (Create, Read, Update, Delete) باستخدام **React + TypeScript + Tailwind CSS + Node.js + Express + SQLite**.

---

## ✨ المميزات

- **📦 Frontend**: React + TypeScript + Tailwind CSS
- **🔧 Backend**: Node.js + Express + SQLite
- **🎨 UI/UX محسّن**: واجهة مستخدم عصرية وسهلة الاستخدام
- **🔄 عمليات CRUD كاملة**: إنشاء، قراءة، تحديث، حذف
- **🌐 API RESTful**: نظام API متكامل وموثق
- **⚡ سريع ومرن**: سهولة التخصيص وإعادة الاستخدام
- **📱 Responsive**: متجاوب مع جميع الأجهزة
- **🔍 بحث متقدم**: إمكانية البحث في جميع الحقول
- **✅ Validation**: التحقق من صحة البيانات

---

## 📂 هيكل المشروع

```
crud-app/
├── src/                      # Frontend (React)
│   ├── pages/               # الصفحات الخمس
│   │   ├── HomePage.tsx     # 1. الصفحة الرئيسية
│   │   ├── ListPage.tsx     # 2. قائمة السجلات
│   │   ├── CreatePage.tsx   # 3. إضافة سجل جديد
│   │   ├── EditPage.tsx     # 4. تعديل سجل
│   │   └── ViewPage.tsx     # 5. عرض تفاصيل السجل
│   ├── components/          # المكونات
│   │   └── Navbar.tsx       # شريط التنقل
│   ├── hooks/               # Custom Hooks
│   │   └── useEntityCrud.ts # Hook للعمليات CRUD
│   ├── config/              # الإعدادات
│   │   └── entityConfig.ts  # تخصيص الكيان والحقول
│   ├── types/               # TypeScript Types
│   │   └── entity.ts
│   └── App.tsx              # التطبيق الرئيسي
│
├── server/                   # Backend (Node.js)
│   ├── routes/
│   │   └── crudRoutes.js    # مسارات API العامة
│   ├── database.js          # إعداد قاعدة البيانات
│   ├── server.js            # الخادم الرئيسي
│   └── package.json
│
└── README.md
```

---

## 🚀 البدء السريع

### المتطلبات الأساسية

- Node.js (v16 أو أحدث)
- npm أو yarn

### 1. تثبيت المكتبات

#### Frontend
```bash
npm install
```

#### Backend
```bash
cd server
npm install
```

### 2. تشغيل المشروع

#### تشغيل Backend
```bash
cd server
npm run dev
```
الخادم سيعمل على: `http://localhost:5000`

#### تشغيل Frontend
```bash
npm run dev
```
التطبيق سيفتح على: `http://localhost:5173`

---

## 🎯 كيفية التخصيص

### تخصيص الكيان (Entity)

افتح الملف: [`src/config/entityConfig.ts`](src/config/entityConfig.ts)

```typescript
export const tasksConfig: EntityConfig = {
  name: 'tasks',        // اسم الكيان بالإنجليزية
  label: 'المهام',      // اسم الكيان بالعربية
  fields: [
    {
      key: 'title',
      label: 'عنوان المهمة',
      type: 'text',
      required: true
    },
    {
      key: 'description',
      label: 'الوصف',
      type: 'textarea',
      required: true
    },
    {
      key: 'status',
      label: 'الحالة',
      type: 'select',
      required: true,
      options: ['قيد الانتظار', 'قيد التنفيذ', 'مكتملة']
    },
    // أضف المزيد من الحقول هنا...
  ],
};
```

### أنواع الحقول المدعومة

- `text` - نص عادي
- `email` - بريد إلكتروني
- `number` - رقم
- `date` - تاريخ
- `textarea` - نص طويل
- `select` - قائمة منسدلة (يجب تحديد `options`)

---

## 🌐 API Endpoints

### المهام (Tasks)

| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/api/tasks` | جلب جميع المهام |
| GET | `/api/tasks/:id` | جلب مهمة واحدة |
| POST | `/api/tasks` | إنشاء مهمة جديدة |
| PUT | `/api/tasks/:id` | تحديث مهمة |
| DELETE | `/api/tasks/:id` | حذف مهمة |

### جهات الاتصال (Contacts)

| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/api/contacts` | جلب جميع جهات الاتصال |
| POST | `/api/contacts` | إضافة جهة اتصال |
| PUT | `/api/contacts/:id` | تحديث جهة اتصال |
| DELETE | `/api/contacts/:id` | حذف جهة اتصال |

### المنتجات (Products)

| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/api/products` | جلب جميع المنتجات |
| POST | `/api/products` | إضافة منتج |
| PUT | `/api/products/:id` | تحديث منتج |
| DELETE | `/api/products/:id` | حذف منتج |

---

## 📝 أمثلة API

### إنشاء مهمة جديدة
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "مهمة جديدة",
    "description": "وصف المهمة",
    "status": "قيد الانتظار",
    "priority": "عالية"
  }'
```

### جلب جميع المهام
```bash
curl http://localhost:5000/api/tasks
```

---

## 🎨 الصفحات الخمس

### 1. **الصفحة الرئيسية** (`/`)
- عرض مميزات القالب
- روابط سريعة للبدء
- أمثلة للاستخدام

### 2. **صفحة القائمة** (`/tasks`)
- عرض جميع السجلات في جدول
- بحث متقدم
- أزرار سريعة (عرض، تعديل، حذف)

### 3. **صفحة الإضافة** (`/tasks/create`)
- نموذج لإنشاء سجل جديد
- التحقق من صحة البيانات
- رسائل خطأ واضحة

### 4. **صفحة التعديل** (`/tasks/edit/:id`)
- تحميل البيانات الحالية
- تعديل الحقول
- حفظ التغييرات

### 5. **صفحة العرض** (`/tasks/view/:id`)
- عرض تفاصيل السجل كاملة
- معلومات metadata (ID, تاريخ الإنشاء)
- أزرار تعديل وحذف

---

## 🛠️ التقنيات المستخدمة

### Frontend
- **React 18** - مكتبة بناء واجهات المستخدم
- **TypeScript** - لغة البرمجة
- **Tailwind CSS** - إطار عمل CSS
- **React Router** - التنقل بين الصفحات
- **Lucide React** - الأيقونات

### Backend
- **Node.js** - بيئة تشغيل JavaScript
- **Express** - إطار عمل الخادم
- **SQLite3** - قاعدة البيانات
- **CORS** - السماح بطلبات Cross-Origin
- **UUID** - توليد معرفات فريدة

---

## 📚 حالات الاستخدام

- **مشاريع التدريب**: مثالي للتعلم والتدريب على CRUD
- **التطبيقات الداخلية**: أساس سريع لتطبيقات إدارة البيانات
- **Prototyping**: إنشاء نماذج أولية بسرعة
- **إدارة المهام**: تطبيقات To-Do وإدارة المشاريع
- **إدارة جهات الاتصال**: دفاتر العناوين والاتصالات
- **إدارة المنتجات**: كتالوجات ومخزون

---

## 🔧 التطوير والتخصيص

### إضافة كيان جديد

1. أضف الإعدادات في [`entityConfig.ts`](src/config/entityConfig.ts)
2. أضف الجدول في [`server/database.js`](server/database.js)
3. أضف المسارات في [`App.tsx`](src/App.tsx)

### إضافة حقل جديد

```typescript
{
  key: 'newField',
  label: 'الحقل الجديد',
  type: 'text',
  required: false
}
```

---

## 🤝 المساهمة

المساهمات مرحب بها! يمكنك:
- فتح Issue لتقرير مشكلة
- إرسال Pull Request لتحسينات
- مشاركة أفكار جديدة

---

## 📄 الترخيص

MIT License - مفتوح المصدر للاستخدام الحر

---

## 👨‍💻 المطور

تم إنشاء هذا القالب كأداة تعليمية ومشاريع داخلية سريعة التطوير.

---

## 📞 الدعم

إذا واجهت أي مشاكل أو لديك أسئلة:
- راجع الملفات المصدرية
- تحقق من console للأخطاء
- تأكد من تشغيل Backend و Frontend معاً

---

**🎉 استمتع بالتطوير السريع!**
