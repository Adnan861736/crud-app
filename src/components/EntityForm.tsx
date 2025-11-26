// src/components/EntityForm.tsx
import { useState } from 'react';
import { EntitySchema } from '../types/entity';

interface EntityFormProps {
  schema: EntitySchema;
  onSubmit: (data: Record<string, any>) => void;
  initialValues?: Record<string, any>;
  submitLabel?: string;
}

export const EntityForm = ({
  schema,
  onSubmit,
  initialValues = {},
  submitLabel = "حفظ",
}: EntityFormProps) => {
  const [formData, setFormData] = useState<Record<string, any>>(initialValues);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {Object.entries(schema).map(([key, field]) => (
        <div key={key}>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {field.label}
          </label>
          {field.type === 'date' ? (
            <input
              type="date"
              name={key}
              value={formData[key] || ''}
              onChange={handleChange}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          ) : (
            <input
              type={field.type}
              name={key}
              value={formData[key] || ''}
              onChange={handleChange}
              placeholder={`أدخل ${field.label.toLowerCase()}`}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          )}
        </div>
      ))}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
      >
        {submitLabel}
      </button>
    </form>
  );
};