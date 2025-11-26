import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { createCrudRoutes } from './routes/crudRoutes.js';
import db from './database.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// تسجيل الطلبات
app.use((req, res, next) => {
  console.log(`📝 ${req.method} ${req.path}`);
  next();
});

// الصفحة الرئيسية
app.get('/', (req, res) => {
  res.json({
    message: '🚀 مرحباً بك في CRUD Template API',
    version: '1.0.0',
    endpoints: {
      tasks: '/api/tasks',
      contacts: '/api/contacts',
      products: '/api/products',
    },
    documentation: 'راجع ملف README.md للحصول على التفاصيل الكاملة',
  });
});

// مسارات API للكيانات
app.use('/api/tasks', createCrudRoutes('tasks'));
app.use('/api/contacts', createCrudRoutes('contacts'));
app.use('/api/products', createCrudRoutes('products'));

// معالجة الأخطاء 404
app.use((req, res) => {
  res.status(404).json({ error: 'المسار غير موجود' });
});

// معالجة الأخطاء العامة
app.use((err, req, res, next) => {
  console.error('❌ خطأ في الخادم:', err);
  res.status(500).json({ error: 'حدث خطأ في الخادم' });
});

// بدء الخادم
app.listen(PORT, () => {
  console.log('\n===========================================');
  console.log(`✅ الخادم يعمل على المنفذ ${PORT}`);
  console.log(`🌐 الرابط: http://localhost:${PORT}`);
  console.log(`📚 API Endpoints:`);
  console.log(`   - GET/POST    http://localhost:${PORT}/api/tasks`);
  console.log(`   - GET/PUT/DEL http://localhost:${PORT}/api/tasks/:id`);
  console.log(`   - GET/POST    http://localhost:${PORT}/api/contacts`);
  console.log(`   - GET/PUT/DEL http://localhost:${PORT}/api/contacts/:id`);
  console.log(`   - GET/POST    http://localhost:${PORT}/api/products`);
  console.log(`   - GET/PUT/DEL http://localhost:${PORT}/api/products/:id`);
  console.log('===========================================\n');
});

// إغلاق قاعدة البيانات عند إيقاف الخادم
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('❌ خطأ في إغلاق قاعدة البيانات:', err.message);
    } else {
      console.log('\n✅ تم إغلاق الاتصال بقاعدة البيانات');
    }
    process.exit(0);
  });
});
