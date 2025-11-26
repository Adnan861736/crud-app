// src/components/EntityList.tsx
import { Entity, EntitySchema } from '../types/entity';
import { EntityCard } from './EntityCard';
import { Plus, Inbox, TrendingUp } from 'lucide-react';

interface EntityListProps {
  entities: Entity[];
  schema: EntitySchema;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onCreate: () => void;
  entityLabel: string;
}

export const EntityList = ({
  entities,
  schema,
  onEdit,
  onDelete,
  onCreate,
  entityLabel,
}: EntityListProps) => {
  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm" dir="rtl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl text-white shadow-lg">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {entities.length} {entityLabel}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {entities.length === 0 ? 'لا توجد مهام بعد' : 'إجمالي المهام المسجلة'}
            </p>
          </div>
        </div>

        <button
          onClick={onCreate}
          className="group flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
          <span>إضافة {entityLabel}</span>
        </button>
      </div>

      {/* Entity Grid */}
      {entities.length === 0 ? (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-12 text-center border-2 border-dashed border-gray-300 dark:border-gray-700" dir="rtl">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-200 dark:bg-gray-700 rounded-full mb-6">
            <Inbox className="w-10 h-10 text-gray-400 dark:text-gray-500" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            لا توجد مهام بعد
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
            ابدأ بإضافة مهمة جديدة لتنظيم عملك وتتبع تقدمك بكفاءة
          </p>
          <button
            onClick={onCreate}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="w-5 h-5" />
            <span>أضف أول {entityLabel}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {entities.map(entity => (
            <EntityCard
              key={entity.id}
              entity={entity}
              schema={schema}
              onEdit={() => onEdit(entity.id)}
              onDelete={() => onDelete(entity.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};