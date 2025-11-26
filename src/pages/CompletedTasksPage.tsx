import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Eye, Trash2, Calendar } from 'lucide-react';
import { useEntityCrud } from '../hooks/useEntityCrud';

export default function CompletedTasksPage() {
  const { entities, remove, loading } = useEntityCrud('tasks');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const navigate = useNavigate();

  // تصفية المهام المكتملة فقط
  const completedTasks = entities.filter((task) => task.status === 'مكتملة');

  const handleDelete = async (id: string) => {
    try {
      await remove(id);
      setDeleteConfirm(null);
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('حدث خطأ أثناء الحذف. الرجاء المحاولة مرة أخرى.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <Link
            to="/tasks"
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            العودة إلى جميع المهام
          </Link>
          <div className="flex items-center gap-4 mb-2">
            <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-500" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              المهام المكتملة
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            عدد المهام المكتملة: {completedTasks.length}
          </p>
        </div>

        {/* Empty State */}
        {completedTasks.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 p-12 text-center">
            <CheckCircle className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              لا توجد مهام مكتملة بعد
            </h3>
            <p className="text-gray-500 dark:text-gray-500 mb-6">
              ابدأ بإنجاز المهام لرؤيتها هنا
            </p>
            <Link
              to="/tasks"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              عرض جميع المهام
            </Link>
          </div>
        ) : (
          <>
          
            {/* Completed Tasks Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedTasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 p-6 hover:border-green-500 dark:hover:border-green-600 transition-all hover:shadow-lg"
                >
                  {/* Status Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-sm font-semibold">
                      <CheckCircle className="w-4 h-4" />
                      مكتملة
                    </div>
                    {task.priority && (
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          task.priority === 'عالية'
                            ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                            : task.priority === 'متوسطة'
                            ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                            : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                        }`}
                      >
                        {task.priority}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {task.title}
                  </h3>

                  {/* Description */}
                  {task.description && (
                    <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                      {task.description}
                    </p>
                  )}

                  {/* Date */}
                  {task.dueDate && (
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-500 mb-4">
                      <Calendar className="w-4 h-4" />
                      {new Date(task.dueDate).toLocaleDateString('ar-EG')}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <button
                      onClick={() => navigate(`/tasks/view/${task.id}`)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      عرض
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(task.id)}
                      className="p-2 text-red-600 dark:text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                      title="حذف"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6 transform transition-all">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trash2 className="w-8 h-8 text-red-600 dark:text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  حذف المهمة المكتملة؟
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  هل أنت متأكد من حذف هذه المهمة؟ لا يمكن التراجع عن هذا الإجراء.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setDeleteConfirm(null)}
                    className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                  >
                    إلغاء
                  </button>
                  <button
                    onClick={() => handleDelete(deleteConfirm)}
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
                  >
                    حذف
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
