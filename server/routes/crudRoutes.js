import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { dbMethods } from '../database.js';

const router = express.Router();

// دالة عامة لإنشاء مسارات CRUD لأي كيان
export function createCrudRoutes(entityName) {
  const routes = express.Router();

  // Get All - الحصول على جميع السجلات
  routes.get('/', async (req, res) => {
    try {
      const items = await dbMethods.getAll(entityName);
      res.json(items);
    } catch (error) {
      console.error(`خطأ في جلب ${entityName}:`, error);
      res.status(500).json({ error: 'حدث خطأ في الخادم' });
    }
  });

  // Get By ID - الحصول على سجل واحد
  routes.get('/:id', async (req, res) => {
    try {
      const item = await dbMethods.getById(entityName, req.params.id);
      if (!item) {
        return res.status(404).json({ error: 'السجل غير موجود' });
      }
      res.json(item);
    } catch (error) {
      console.error(`خطأ في جلب ${entityName}:`, error);
      res.status(500).json({ error: 'حدث خطأ في الخادم' });
    }
  });

  // Create - إنشاء سجل جديد
  routes.post('/', async (req, res) => {
    try {
      const data = {
        id: uuidv4(),
        createdAt: new Date().toISOString(),
        ...req.body,
      };

      await dbMethods.create(entityName, data);
      res.status(201).json(data);
    } catch (error) {
      console.error(`خطأ في إنشاء ${entityName}:`, error);
      res.status(500).json({ error: 'حدث خطأ في الخادم' });
    }
  });

  // Update - تحديث سجل موجود
  routes.put('/:id', async (req, res) => {
    try {
      const { id, createdAt, ...updateData } = req.body;
      const result = await dbMethods.update(entityName, req.params.id, updateData);

      if (result.changes === 0) {
        return res.status(404).json({ error: 'السجل غير موجود' });
      }

      const updated = await dbMethods.getById(entityName, req.params.id);
      res.json(updated);
    } catch (error) {
      console.error(`خطأ في تحديث ${entityName}:`, error);
      res.status(500).json({ error: 'حدث خطأ في الخادم' });
    }
  });

  // Delete - حذف سجل
  routes.delete('/:id', async (req, res) => {
    try {
      const result = await dbMethods.delete(entityName, req.params.id);

      if (result.changes === 0) {
        return res.status(404).json({ error: 'السجل غير موجود' });
      }

      res.json({ message: 'تم الحذف بنجاح' });
    } catch (error) {
      console.error(`خطأ في حذف ${entityName}:`, error);
      res.status(500).json({ error: 'حدث خطأ في الخادم' });
    }
  });

  return routes;
}

export default router;
