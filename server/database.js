import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// إنشاء قاعدة بيانات SQLite
const db = new sqlite3.Database(join(__dirname, 'database.sqlite'), (err) => {
  if (err) {
    console.error('❌ فشل الاتصال بقاعدة البيانات:', err.message);
  } else {
    console.log('✅ تم الاتصال بقاعدة البيانات بنجاح');
    initDatabase();
  }
});

// إنشاء الجداول الأساسية
function initDatabase() {
  // جدول المهام (Tasks)
  db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT,
      priority TEXT,
      dueDate TEXT,
      createdAt TEXT NOT NULL
    )
  `, (err) => {
    if (err) {
      console.error('❌ خطأ في إنشاء جدول المهام:', err.message);
    } else {
      console.log('✅ جدول المهام جاهز');
      insertSampleData();
    }
  });

  // جدول جهات الاتصال (Contacts)
  db.run(`
    CREATE TABLE IF NOT EXISTS contacts (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      company TEXT,
      notes TEXT,
      createdAt TEXT NOT NULL
    )
  `, (err) => {
    if (err) {
      console.error('❌ خطأ في إنشاء جدول جهات الاتصال:', err.message);
    } else {
      console.log('✅ جدول جهات الاتصال جاهز');
    }
  });

  // جدول المنتجات (Products)
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      price REAL,
      quantity INTEGER,
      category TEXT,
      description TEXT,
      createdAt TEXT NOT NULL
    )
  `, (err) => {
    if (err) {
      console.error('❌ خطأ في إنشاء جدول المنتجات:', err.message);
    } else {
      console.log('✅ جدول المنتجات جاهز');
    }
  });
}

// إضافة بيانات وهمية
function insertSampleData() {
  // حذف البيانات القديمة أولاً
  db.run('DELETE FROM tasks', [], (err) => {
    if (err) {
      console.error('❌ خطأ في حذف البيانات القديمة:', err.message);
      return;
    }

    console.log('📝 جاري إضافة بيانات تجريبية جديدة...');

    const sampleTasks = [
      {
        id: 'task-1',
        title: 'تصميم واجهة المستخدم الرئيسية',
        description: 'إنشاء تصميم حديث وجذاب لواجهة المستخدم الرئيسية باستخدام Figma',
        status: 'قيد التنفيذ',
        priority: 'عالية',
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'task-2',
        title: 'كتابة وثائق API',
        description: 'توثيق جميع نقاط النهاية في API مع أمثلة الاستخدام',
        status: 'مكتملة',
        priority: 'متوسطة',
        dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'task-3',
        title: 'إصلاح مشاكل الأداء',
        description: 'تحسين سرعة تحميل الصفحات وتقليل استهلاك الذاكرة',
        status: 'معلقة',
        priority: 'عالية',
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'task-4',
        title: 'اجتماع فريق التطوير',
        description: 'مراجعة التقدم الأسبوعي ومناقشة الخطط القادمة',
        status: 'مكتملة',
        priority: 'منخفضة',
        dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'task-5',
        title: 'إضافة نظام المصادقة',
        description: 'تطبيق نظام تسجيل الدخول والمصادقة باستخدام JWT',
        status: 'قيد التنفيذ',
        priority: 'عالية',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'task-6',
        title: 'اختبار التطبيق',
        description: 'كتابة اختبارات شاملة للمكونات والوظائف الرئيسية',
        status: 'معلقة',
        priority: 'متوسطة',
        dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'task-7',
        title: 'تحديث المكتبات',
        description: 'تحديث جميع المكتبات إلى أحدث الإصدارات المستقرة',
        status: 'مكتملة',
        priority: 'منخفضة',
        dueDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'task-8',
        title: 'دمج نظام الدفع',
        description: 'إضافة بوابة الدفع الإلكتروني لمعالجة المدفوعات',
        status: 'قيد التنفيذ',
        priority: 'عالية',
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];

    sampleTasks.forEach((task) => {
      const columns = Object.keys(task).join(', ');
      const placeholders = Object.keys(task).map(() => '?').join(', ');
      const values = Object.values(task);

      db.run(
        `INSERT INTO tasks (${columns}) VALUES (${placeholders})`,
        values,
        (err) => {
          if (err) console.error('❌ خطأ في إضافة المهمة:', err.message);
        }
      );
    });

    console.log('✅ تم إضافة 8 مهام تجريبية بنجاح');
  });
}

// دوال عامة للـ CRUD
export const dbMethods = {
  // Get All
  getAll: (tableName) => {
    return new Promise((resolve, reject) => {
      db.all(`SELECT * FROM ${tableName} ORDER BY createdAt DESC`, [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  // Get By ID
  getById: (tableName, id) => {
    return new Promise((resolve, reject) => {
      db.get(`SELECT * FROM ${tableName} WHERE id = ?`, [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  },

  // Create
  create: (tableName, data) => {
    return new Promise((resolve, reject) => {
      const columns = Object.keys(data).join(', ');
      const placeholders = Object.keys(data).map(() => '?').join(', ');
      const values = Object.values(data);

      db.run(
        `INSERT INTO ${tableName} (${columns}) VALUES (${placeholders})`,
        values,
        function (err) {
          if (err) reject(err);
          else resolve({ id: data.id, changes: this.changes });
        }
      );
    });
  },

  // Update
  update: (tableName, id, data) => {
    return new Promise((resolve, reject) => {
      const setClause = Object.keys(data)
        .map((key) => `${key} = ?`)
        .join(', ');
      const values = [...Object.values(data), id];

      db.run(
        `UPDATE ${tableName} SET ${setClause} WHERE id = ?`,
        values,
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
  },

  // Delete
  delete: (tableName, id) => {
    return new Promise((resolve, reject) => {
      db.run(`DELETE FROM ${tableName} WHERE id = ?`, [id], function (err) {
        if (err) reject(err);
        else resolve({ changes: this.changes });
      });
    });
  },
};

export default db;
