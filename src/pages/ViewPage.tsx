import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Calendar, Hash, AlertCircle } from 'lucide-react';
import { useEntityCrud } from '../hooks/useEntityCrud';
import { Entity } from '../types/entity';

interface ViewPageProps {
  entityName: string;
  entityLabel: string;
  fields: { key: string; label: string }[];
}

export default function ViewPage({ entityName, entityLabel, fields }: ViewPageProps) {
  const { id } = useParams<{ id: string }>();
  const { entities, remove } = useEntityCrud(entityName);
  const navigate = useNavigate();
  const [entity, setEntity] = useState<Entity | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  useEffect(() => {
    const found = entities.find((e) => e.id === id);
    if (found) {
      setEntity(found);
    }
  }, [entities, id]);

  const handleDelete = () => {
    if (id) {
      remove(id);
      navigate(`/${entityName}`);
    }
  };

  const handleCancel = () => {
    navigate(`/${entityName}`);
  };

  if (!entity) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 text-center max-w-md">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">السجل غير موجود</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            لم يتم العثور على السجل المطلوب
          </p>
          <button
            onClick={handleCancel}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            العودة إلى القائمة
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={handleCancel}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            العودة إلى القائمة
          </button>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              تفاصيل {entityLabel.slice(0)}
            </h1>
            <div className="flex gap-3">
              <Link
                to={`/${entityName}/edit/${id}`}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center gap-2"
              >
                <Edit className="w-5 h-5" />
                تعديل
              </Link>
              <button
                onClick={() => setDeleteConfirm(true)}
                className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center gap-2"
              >
                <Trash2 className="w-5 h-5" />
                حذف
              </button>
            </div>
          </div>
        </div>

        {/* Details Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
          <div className="bg-gradient-to-r bg-blue-600  p-6">
            <h2 className="text-white text-xl font-semibold">معلومات السجل</h2>
          </div>

          <div className="p-6 md:p-8">
            {/* Metadata */}
            <div className="grid md:grid-cols-2 gap-4 mb-8 pb-6 border-b dark:border-gray-700">
              <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <Hash className="w-5 h-5 text-blue-600 dark:text-blue-500" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">المعرّف</p>
                  <p className="font-mono text-sm font-semibold text-gray-900 dark:text-white">
                    {entity.id}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-500" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">تاريخ الإنشاء</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {new Date(entity.createdAt).toLocaleString('ar-EG', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Fields */}
            <div className="grid md:grid-cols-2 gap-6">
              {fields.map((field) => (
                <div key={field.key} className="border-r-4 border-blue-500 dark:border-blue-600 pr-4">
                  <label className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
                    {field.label}
                  </label>
                  <p className="text-lg text-gray-900 dark:text-white">
                    {entity[field.key] ? String(entity[field.key]) : '-'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        
        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6 transform transition-all">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  تأكيد الحذف
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  هل أنت متأكد من حذف هذا السجل؟ لا يمكن التراجع عن هذا الإجراء.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setDeleteConfirm(false)}
                    className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                  >
                    إلغاء
                  </button>
                  <button
                    onClick={handleDelete}
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
                  >
                    حذف نهائياً
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
