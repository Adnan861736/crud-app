// src/types/entity.ts
export type Entity = {
  id: string;
  createdAt: string;
  [key: string]: any; // يسمح بخصائص ديناميكية حسب الكيان
};

export type EntitySchema = {
  [key: string]: { label: string; type: 'text' | 'number' | 'date' | 'email' };
};