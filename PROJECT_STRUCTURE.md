# 📁 هيكل المشروع التفصيلي

## 🎯 نظرة عامة

هذا القالب يتكون من جزئين رئيسيين:
- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express + SQLite

---

## 📂 الملفات والمجلدات

```
crud-app/
│
├── 📁 src/                          # Frontend Source Code
│   │
│   ├── 📁 pages/                    # الصفحات الخمس
│   │   ├── HomePage.tsx             # ✅ الصفحة الرئيسية - عرض المميزات
│   │   ├── ListPage.tsx             # ✅ قائمة السجلات - جدول + بحث
│   │   ├── CreatePage.tsx           # ✅ إضافة سجل - نموذج + validation
│   │   ├── EditPage.tsx             # ✅ تعديل سجل - تحميل بيانات + تحديث
│   │   └── ViewPage.tsx             # ✅ عرض تفاصيل - معلومات كاملة
│   │
│   ├── 📁 components/               # المكونات القابلة لإعادة الاستخدام
│   │   └── Navbar.tsx               # ✅ شريط التنقل - روابط ديناميكية
│   │
│   ├── 📁 hooks/                    # Custom React Hooks
│   │   └── useEntityCrud.ts         # ✅ Hook للعمليات CRUD + API calls
│   │
│   ├── 📁 config/                   # ملفات الإعدادات
│   │   └── entityConfig.ts          # ✅ تخصيص الكيانات والحقول
│   │
│   ├── 📁 types/                    # TypeScript Type Definitions
│   │   └── entity.ts                # ✅ تعريف Entity و EntitySchema
│   │
│   ├── App.tsx                      # ✅ التطبيق الرئيسي + Routing
│   ├── main.tsx                     # Entry Point
│   └── index.css                    # Tailwind Styles
│
├── 📁 server/                       # Backend Source Code
│   │
│   ├── 📁 routes/
│   │   └── crudRoutes.js            # ✅ مسارات CRUD العامة (قابلة لإعادة الاستخدام)
│   │
│   ├── database.js                  # ✅ إعداد SQLite + دوال CRUD العامة
│   ├── server.js                    # ✅ Express Server + API Endpoints
│   ├── package.json                 # ✅ Backend Dependencies
│   ├── .env.example                 # ✅ مثال لملف البيئة
│   └── README.md                    # ✅ توثيق Backend
│
├── 📁 public/                       # Static Files
│
├── 📄 package.json                  # ✅ Frontend Dependencies
├── 📄 tailwind.config.js            # ✅ Tailwind Configuration
├── 📄 tsconfig.json                 # ✅ TypeScript Configuration
├── 📄 vite.config.ts                # ✅ Vite Configuration
├── 📄 .gitignore                    # ✅ Git Ignore Rules
│
├── 📄 README.md                     # ✅ التوثيق الرئيسي (شامل)
├── 📄 QUICKSTART.md                 # ✅ دليل البدء السريع
├── 📄 PROJECT_STRUCTURE.md          # ✅ هذا الملف - هيكل المشروع
└── 📄 start.bat                     # ✅ ملف تشغيل سريع (Windows)
```

---

## 🔧 ملفات الإعدادات

### Frontend

| الملف | الوصف |
|-------|-------|
| `package.json` | مكتبات Frontend + Scripts |
| `tailwind.config.js` | إعدادات Tailwind CSS |
| `tsconfig.json` | إعدادات TypeScript |
| `vite.config.ts` | إعدادات Vite Build Tool |

### Backend

| الملف | الوصف |
|-------|-------|
| `server/package.json` | مكتبات Backend + Scripts |
| `server/.env.example` | مثال لمتغيرات البيئة |

---

## 📋 الصفحات والوظائف

### 1. HomePage.tsx
- **المسار**: `/`
- **الوظيفة**: صفحة ترحيبية توضح مميزات القالب
- **المكونات**:
  - Hero Section
  - Features Grid
  - How to Use
  - Examples

### 2. ListPage.tsx
- **المسار**: `/{entity}` (مثل `/tasks`)
- **الوظيفة**: عرض جميع السجلات
- **المميزات**:
  - جدول ديناميكي
  - بحث متقدم
  - Empty State
  - Delete Modal

### 3. CreatePage.tsx
- **المسار**: `/{entity}/create`
- **الوظيفة**: إضافة سجل جديد
- **المميزات**:
  - نموذج ديناميكي
  - Validation
  - Error Messages
  - Loading State

### 4. EditPage.tsx
- **المسار**: `/{entity}/edit/:id`
- **الوظيفة**: تعديل سجل موجود
- **المميزات**:
  - تحميل البيانات الحالية
  - تحديث الحقول
  - Metadata Display

### 5. ViewPage.tsx
- **المسار**: `/{entity}/view/:id`
- **الوظيفة**: عرض تفاصيل السجل
- **المميزات**:
  - عرض جميع الحقول
  - Metadata (ID, Created At)
  - أزرار Edit & Delete

---

## 🔄 تدفق البيانات (Data Flow)

```
Frontend (React)
    ↓
useEntityCrud Hook
    ↓
Fetch API
    ↓
Backend (Express)
    ↓
crudRoutes.js
    ↓
database.js (SQLite)
```

---

## 🎨 التصميم (UI/UX)

### الألوان
- **Primary**: Blue-600 إلى Purple-600 (Gradient)
- **Success**: Green-600
- **Danger**: Red-600
- **Background**: Gray-50

### المكونات المشتركة
- Navbar - شريط تنقل ثابت
- Modal - نافذة منبثقة للحذف
- Form - نماذج ديناميكية
- Table - جداول responsive

---

## 🔐 الأمان

### Frontend
- التحقق من صحة المدخلات (Client-side Validation)
- معالجة الأخطاء

### Backend
- CORS Configuration
- Error Handling
- SQL Injection Prevention (Parameterized Queries)

---

## 📦 المكتبات الرئيسية

### Frontend
```json
{
  "react": "^18.3.1",
  "react-router-dom": "^6.22.0",
  "typescript": "^5.4.2",
  "tailwindcss": "^3.4.18",
  "lucide-react": "^0.263.1"
}
```

### Backend
```json
{
  "express": "^4.18.2",
  "sqlite3": "^5.1.7",
  "cors": "^2.8.5",
  "uuid": "^9.0.1"
}
```

---

## 🚀 نقاط التوسع

### سهل التخصيص
- أضف كيانات جديدة في `entityConfig.ts`
- أضف جداول جديدة في `database.js`
- أضف مسارات جديدة في `App.tsx` و `server.js`

### إمكانيات التطوير
- إضافة Authentication
- إضافة File Upload
- إضافة Pagination
- إضافة Sorting
- إضافة Filters المتقدمة
- استخدام قاعدة بيانات أخرى (MySQL, PostgreSQL)

---

**✅ المشروع جاهز للاستخدام والتخصيص!**
