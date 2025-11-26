// src/pages/EntityPage.tsx
import { useState } from 'react';
import { useEntityCrud } from '../hooks/useEntityCrud';
import { EntityForm } from '../components/EntityForm';
import { EntityList } from '../components/EntityList';
import { EntitySchema } from '../types/entity';
import { X, ListTodo } from 'lucide-react';

// ⚙️ ⚙️ ⚙️ ← هنا فقط غيّر الإعدادات حسب الكيان المطلوب!
const ENTITY_NAME = 'Task'; // ← مثل: 'Contact', 'Product', 'Student'
const ENTITY_LABEL = 'مهمة'; // ← لعرضها في الواجهة
const SCHEMA: EntitySchema = {
  title: { label: 'العنوان', type: 'text' },
  description: { label: 'الوصف', type: 'text' },
  priority: { label: 'الأولوية', type: 'number' },
};

export const EntityPage = () => {
  const { entities, create, update, remove, loading } = useEntityCrud(ENTITY_NAME);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const handleCreate = (data: Record<string, any>) => {
    create(data);
    setShowForm(false);
  };

  const handleUpdate = (data: Record<string, any>) => {
    if (editingId) {
      update(editingId, data);
      setEditingId(null);
      setShowForm(false);
    }
  };

  const startEditing = (id: string) => {
    setEditingId(id);
    setShowForm(true);
  };

  const initialValues = editingId
    ? entities.find(e => e.id === editingId) || {}
    : {};

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">جارٍ التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 md:p-8 border border-gray-200 dark:border-gray-700 shadow-sm" dir="rtl">
        <div className="flex items-center gap-4 mb-2">
          <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl text-white shadow-lg">
            <ListTodo className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">إدارة المهام</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">أضف، عدّل، وتابع مهامك بكفاءة</p>
          </div>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" dir="rtl">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-2xl flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                {editingId ? `تعديل ${ENTITY_LABEL}` : `إضافة ${ENTITY_LABEL} جديدة`}
              </h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                }}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6">
              <EntityForm
                schema={SCHEMA}
                initialValues={initialValues}
                onSubmit={editingId ? handleUpdate : handleCreate}
                submitLabel={editingId ? 'تحديث' : 'إضافة'}
              />

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                }}
                className="mt-4 w-full px-6 py-3 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-semibold"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Entity List */}
      <EntityList
        entities={entities}
        schema={SCHEMA}
        entityLabel={ENTITY_LABEL}
        onCreate={() => setShowForm(true)}
        onEdit={startEditing}
        onDelete={remove}
      />
    </div>
  );
};