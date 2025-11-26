// src/components/EntityCard.tsx
import { Entity, EntitySchema } from '../types/entity';
import { Edit2, Trash2, Clock, CheckCircle2 } from 'lucide-react';

interface EntityCardProps {
  entity: Entity;
  schema: EntitySchema;
  onEdit: () => void;
  onDelete: () => void;
}

export const EntityCard = ({ entity, schema, onEdit, onDelete }: EntityCardProps) => {
  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('ar-SA', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  const getPriorityColor = (priority: number) => {
    if (priority >= 8) return 'from-red-500 to-pink-500';
    if (priority >= 5) return 'from-amber-500 to-orange-500';
    return 'from-emerald-500 to-green-500';
  };

  const getPriorityBg = (priority: number) => {
    if (priority >= 8) return 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800';
    if (priority >= 5) return 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800';
    return 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800';
  };

  const priority = entity.priority ? Number(entity.priority) : 0;

  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-xl p-6 border-2 border-gray-200 dark:border-gray-700 hover:border-transparent hover:shadow-2xl transition-all duration-300 hover:-translate-y-1" dir="rtl">
      {/* Gradient Border on Hover */}
      <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${getPriorityColor(priority)} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm`}></div>

      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 space-y-3">
          {/* Priority Badge */}
          {entity.priority && (
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold border ${getPriorityBg(priority)}`}>
                <CheckCircle2 className="w-4 h-4" />
                <span>الأولوية: {entity.priority}</span>
              </span>
            </div>
          )}

          {/* Entity Fields */}
          {Object.entries(schema).map(([key, field]) => (
            <div key={key} className="space-y-1">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{field.label}</span>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {entity[key] || '—'}
              </p>
            </div>
          ))}

          {/* Timestamp */}
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-200 dark:border-gray-700">
            <Clock className="w-4 h-4" />
            <span>أُنشئ في: {formatDate(entity.createdAt)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2">
          <button
            onClick={onEdit}
            className="group/btn flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-800/30 transition-all font-semibold shadow-sm hover:shadow-md"
          >
            <Edit2 className="w-4 h-4 group-hover/btn:rotate-12 transition-transform" />
            <span>تعديل</span>
          </button>
          <button
            onClick={() => {
              if (confirm('هل أنت متأكد من حذف هذه المهمة؟')) onDelete();
            }}
            className="group/btn flex items-center gap-2 px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-800/30 transition-all font-semibold shadow-sm hover:shadow-md"
          >
            <Trash2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
            <span>حذف</span>
          </button>
        </div>
      </div>
    </div>
  );
};