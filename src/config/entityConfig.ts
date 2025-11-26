// ملف الإعدادات - يمكنك تخصيص الكيان هنا
export interface EntityConfig {
  name: string; // اسم الكيان بالإنجليزية (للمسارات)
  label: string; // اسم الكيان بالعربية (للعرض)
  fields: {
    key: string;
    label: string;
    type: 'text' | 'email' | 'number' | 'date' | 'textarea' | 'select';
    required?: boolean;
    options?: string[]; // للحقول من نوع select
  }[];
}

// ============================================
// هنا يمكنك تخصيص الكيان الخاص بك
// ============================================

export const tasksConfig: EntityConfig = {
  name: 'tasks',
  label: 'المهام',
  fields: [
    { key: 'title', label: 'عنوان المهمة', type: 'text', required: true },
    { key: 'description', label: 'الوصف', type: 'textarea', required: true },
    {
      key: 'status',
      label: 'الحالة',
      type: 'select',
      required: true,
      options: ['قيد الانتظار', 'قيد التنفيذ', 'مكتملة'],
    },
    {
      key: 'priority',
      label: 'الأولوية',
      type: 'select',
      required: true,
      options: ['منخفضة', 'متوسطة', 'عالية'],
    },
    { key: 'dueDate', label: 'تاريخ التسليم', type: 'date', required: false },
  ],
};

// ============================================
// مثال آخر: جهات الاتصال
// ============================================

export const contactsConfig: EntityConfig = {
  name: 'contacts',
  label: 'جهات الاتصال',
  fields: [
    { key: 'name', label: 'الاسم الكامل', type: 'text', required: true },
    { key: 'email', label: 'البريد الإلكتروني', type: 'email', required: true },
    { key: 'phone', label: 'رقم الهاتف', type: 'text', required: true },
    { key: 'company', label: 'اسم الشركة', type: 'text', required: false },
    { key: 'notes', label: 'ملاحظات', type: 'textarea', required: false },
  ],
};

// ============================================
// مثال آخر: المنتجات
// ============================================

export const productsConfig: EntityConfig = {
  name: 'products',
  label: 'المنتجات',
  fields: [
    { key: 'name', label: 'اسم المنتج', type: 'text', required: true },
    { key: 'price', label: 'السعر', type: 'number', required: true },
    { key: 'quantity', label: 'الكمية', type: 'number', required: true },
    {
      key: 'category',
      label: 'الفئة',
      type: 'select',
      required: true,
      options: ['إلكترونيات', 'ملابس', 'أغذية', 'أخرى'],
    },
    { key: 'description', label: 'الوصف', type: 'textarea', required: false },
  ],
};

// ============================================
// قائمة جميع الكيانات المتاحة
// ============================================

export const allEntities = {
  tasks: tasksConfig,
  contacts: contactsConfig,
  products: productsConfig,
};
