import { useState, useEffect } from 'react';
import { Entity } from '../types/entity';

const API_URL = 'http://localhost:5000/api';

export const useEntityCrud = (entityName: string) => {
  const [entities, setEntities] = useState<Entity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // جلب البيانات من الـ API
  const fetchEntities = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/${entityName}`);
      if (!response.ok) throw new Error('فشل في جلب البيانات');
      const data = await response.json();
      setEntities(data);
      setError(null);
    } catch (err) {
      console.error('خطأ في جلب البيانات:', err);
      setError('فشل الاتصال بالخادم');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEntities();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entityName]);

  // إنشاء
  const create = async (data: Omit<Entity, 'id' | 'createdAt'>) => {
    try {
      const response = await fetch(`${API_URL}/${entityName}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('فشل في إنشاء السجل');
      const newEntity = await response.json();
      setEntities((prev) => [...prev, newEntity]);
    } catch (err) {
      console.error('خطأ في إنشاء السجل:', err);
      throw err;
    }
  };

  // تحديث
  const update = async (id: string, data: Partial<Entity>) => {
    try {
      const response = await fetch(`${API_URL}/${entityName}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('فشل في تحديث السجل');
      const updated = await response.json();
      setEntities((prev) => prev.map((e) => (e.id === id ? updated : e)));
    } catch (err) {
      console.error('خطأ في تحديث السجل:', err);
      throw err;
    }
  };

  // حذف
  const remove = async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/${entityName}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('فشل في حذف السجل');
      setEntities((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      console.error('خطأ في حذف السجل:', err);
      throw err;
    }
  };

  return { entities, create, update, remove, loading, error };
};