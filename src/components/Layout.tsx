// src/components/Layout.tsx
export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            نظام إدارة البيانات
          </h1>
          <p className="text-gray-600 mt-2">قالب قابل لإعادة الاستخدام — طوّره أدنان 🇸🇾</p>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
};