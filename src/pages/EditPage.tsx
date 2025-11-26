import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, X, AlertCircle } from 'lucide-react';
import { useEntityCrud } from '../hooks/useEntityCrud';

interface EditPageProps {
  entityName: string;
  entityLabel: string;
  fields: { key: string; label: string; type: string; required?: boolean; options?: string[] }[];
}

export default function EditPage({ entityName, entityLabel, fields }: EditPageProps) {
  const { id } = useParams<{ id: string }>();
  const { entities, update, loading } = useEntityCrud(entityName);
  const navigate = useNavigate();
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!loading) {
      const entity = entities.find((e) => e.id === id);
      if (entity) {
        setFormData(entity);
        setNotFound(false);
      } else if (entities.length > 0) {
        setNotFound(true);
      }
    }
  }, [entities, id, loading]);

  const handleChange = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[key];
        return newErrors;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    fields.forEach((field) => {
      if (field.required && !formData[field.key]) {
        newErrors[field.key] = `${field.label} مطلوب`;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !id) return;

    setIsSubmitting(true);
    try {
      await update(id, formData);
      navigate(`/${entityName}`);
    } catch (error) {
      console.error('Error updating entity:', error);
      alert('حدث خطأ أثناء التحديث. الرجاء المحاولة مرة أخرى.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate(`/${entityName}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  if (notFound) {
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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            تعديل {entityLabel.slice(0)}
          </h1>
        </div>

        {/* Form */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {fields.map((field) => (
                <div
                  key={field.key}
                  className={field.type === 'textarea' ? 'md:col-span-2' : ''}
                >
                  <label
                    htmlFor={field.key}
                    className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
                  >
                    {field.label}
                    {field.required && <span className="text-red-500 mr-1">*</span>}
                  </label>

                  {field.type === 'textarea' ? (
                    <textarea
                      id={field.key}
                      value={formData[field.key] || ''}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-200 transition-all outline-none resize-none dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 ${
                        errors[field.key]
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-gray-200 dark:border-gray-600 focus:border-blue-500'
                      }`}
                      rows={4}
                      placeholder={`أدخل ${field.label}`}
                    />
                  ) : field.type === 'select' && field.options ? (
                    <select
                      id={field.key}
                      value={formData[field.key] || ''}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-200 transition-all outline-none dark:bg-gray-700 dark:text-white ${
                        errors[field.key]
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-gray-200 dark:border-gray-600 focus:border-blue-500'
                      }`}
                    >
                      <option value="">اختر {field.label}</option>
                      {field.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type}
                      id={field.key}
                      value={formData[field.key] || ''}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-200 transition-all outline-none dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 ${
                        errors[field.key]
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-gray-200 dark:border-gray-600 focus:border-blue-500'
                      }`}
                      placeholder={`أدخل ${field.label}`}
                    />
                  )}

                  {errors[field.key] && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors[field.key]}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Metadata Display */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-sm text-gray-600 dark:text-gray-300">
              <div className="flex items-center justify-between">
                <span>معرّف السجل: {formData.id}</span>
                <span>
                  تاريخ الإنشاء:{' '}
                  {formData.createdAt
                    ? new Date(formData.createdAt).toLocaleDateString('ar-EG')
                    : '-'}
                </span>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t dark:border-gray-700">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 sm:flex-none bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                    جاري الحفظ...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    حفظ التعديلات
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="flex-1 sm:flex-none bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
              >
                <X className="w-5 h-5" />
                إلغاء
              </button>
            </div>
          </form>
        </div>

        {/* Tips Card */}
        <div className="mt-6 bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 rounded-xl p-6">
          <h3 className="font-semibold text-green-900 dark:text-green-400 mb-2">تعديل البيانات:</h3>
          <ul className="text-green-800 dark:text-green-300 space-y-1 text-sm">
            <li>• قم بتحديث الحقول التي تريد تعديلها</li>
            <li>• سيتم الحفاظ على معرّف السجل وتاريخ الإنشاء الأصلي</li>
            <li>• التعديلات ستُحفظ فوراً في التخزين المحلي</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
