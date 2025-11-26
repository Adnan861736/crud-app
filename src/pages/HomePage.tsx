import { Link } from 'react-router-dom';
import { Database, Code, Layers, ArrowLeft, CheckCircle, Sparkles } from 'lucide-react';
import { Zap, RotateCcw, TrendingUp, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/20 border-b border-gray-200/50 dark:border-gray-700/50">
        {/* Background Decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container relative mx-auto px-4 py-12 md:py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 max-w-7xl mx-auto">
            {/* النص */}
            <div className="flex-1 w-full max-w-2xl text-right space-y-8" dir="rtl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-400/20 dark:to-purple-400/20 px-5 py-2.5 rounded-full text-sm font-semibold text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-500/30 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300">
                <Sparkles className="w-4 h-4" />
                <span>إدارة ذكية • سرعة فائقة • تجربة سلسة</span>
              </div>

              {/* العنوان الرئيسي */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                نظام إدارة احترافي
                <span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                  لكل احتياجاتك
                </span>
              </h1>

              {/* الوصف */}
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed">
                حل متكامل لإدارة المهام والبيانات بكفاءة عالية. مصمم ليكون بسيطًا، سريعًا، وموثوقًا لكل احتياجاتك اليومية.
              </p>

              {/* المميزات */}
              <div className="space-y-4">
                <div className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 mt-1 p-2.5 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform duration-200 shadow-sm">
                    <Zap size={22} strokeWidth={2} />
                  </div>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    <span className="font-semibold text-gray-900 dark:text-white">سرعة فائقة:</span> نظام محسّن للأداء مع استجابة فورية
                  </p>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 mt-1 p-2.5 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-200 shadow-sm">
                    <RotateCcw size={22} strokeWidth={2} />
                  </div>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    <span className="font-semibold text-gray-900 dark:text-white">واجهة سهلة:</span> تصميم بديهي يوفر تجربة مستخدم سلسة
                  </p>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 mt-1 p-2.5 rounded-xl bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-200 shadow-sm">
                    <TrendingUp size={22} strokeWidth={2} />
                  </div>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    <span className="font-semibold text-gray-900 dark:text-white">قابل للتوسع:</span> ينمو مع احتياجات عملك بمرونة
                  </p>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 mt-1 p-2.5 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-200 shadow-sm">
                    <ShieldCheck size={22} strokeWidth={2} />
                  </div>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    <span className="font-semibold text-gray-900 dark:text-white">موثوق وآمن:</span> بنية قوية لحماية وإدارة بياناتك
                  </p>
                </div>
              </div>

              {/* الأزرار */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  to="/tasks"
                  className="group inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 focus:ring-4 focus:ring-blue-500/50 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
                >
                  <span>ابدأ الآن مجانًا</span>
                  <ArrowLeft className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-xl border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500"
                >
                  <span>اكتشف المزيد</span>
                </Link>
              </div>
            </div>

            {/* الصورة */}
            <div className="flex-1 w-full max-w-2xl">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition duration-500"></div>
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
                  <img
                    src="/src/pexels-polina-tankilevitch-4443114.jpg"
                    alt="واجهة تطبيق إدارة المهام"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Features Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16" dir="rtl">
          <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-full text-sm font-semibold text-blue-700 dark:text-blue-400 mb-4">
            <Sparkles className="w-4 h-4" />
            <span>مميزات قوية</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            كل ما تحتاجه في مكان واحد
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            مجموعة شاملة من المميزات لبناء تطبيق CRUD احترافي بسرعة وكفاءة
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            icon={<Database className="w-12 h-12" />}
            title="عمليات CRUD كاملة"
            description="إنشاء، قراءة، تحديث، وحذف البيانات مع واجهة سهلة ومباشرة"
            features={['إضافة سجلات', 'تعديل البيانات', 'حذف آمن', 'بحث متقدم']}
            color="blue"
          />
          <FeatureCard
            icon={<Code className="w-12 h-12" />}
            title="تقنيات حديثة"
            description="مبني بأحدث التقنيات والأدوات المتاحة للمطورين"
            features={['React 18', 'TypeScript', 'Tailwind CSS', 'Node.js + Express']}
            color="purple"
          />
          <FeatureCard
            icon={<Layers className="w-12 h-12" />}
            title="قابل للتخصيص"
            description="سهولة تامة في التعديل والتخصيص حسب احتياجاتك"
            features={['إعدادات مركزية', 'مكونات قابلة لإعادة الاستخدام', 'API عامة', 'توثيق شامل']}
            color="emerald"
          />
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative bg-gradient-to-br from-white via-gray-50 to-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 border-y border-gray-200/50 dark:border-gray-700/50">
        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto" dir="rtl">
            <StatCard number="5+" label="صفحات جاهزة" icon={<Layers className="w-6 h-6" />} />
            <StatCard number="3+" label="كيانات جاهزة" icon={<Database className="w-6 h-6" />} />
            <StatCard number="15+" label="API Endpoints" icon={<Code className="w-6 h-6" />} />
            <StatCard number="100%" label="قابل للتخصيص" icon={<Zap className="w-6 h-6" />} />
          </div>
        </div>
      </div>

      {/* Use Cases */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16" dir="rtl">
          <div className="inline-flex items-center gap-2 bg-purple-50 dark:bg-purple-900/20 px-4 py-2 rounded-full text-sm font-semibold text-purple-700 dark:text-purple-400 mb-4">
            <Sparkles className="w-4 h-4" />
            <span>حالات استخدام متعددة</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            مناسب لكل احتياجاتك
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            حل مرن يتكيف مع مختلف أنواع المشاريع والتطبيقات
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <UseCaseCard
            title="إدارة المهام"
            description="تطبيقات To-Do وإدارة المشاريع الشخصية بكفاءة عالية"
            link="/tasks"
          />
          <UseCaseCard
            title="التطبيقات الداخلية"
            description="أدوات إدارة بيانات احترافية للشركات والفرق"
            link="/tasks"
          />
          <UseCaseCard
            title="مشاريع تعليمية"
            description="مثالي للتعلم والتدريب على CRUD Operations والتقنيات الحديثة"
            link="/about"
          />
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 dark:from-blue-700 dark:via-purple-700 dark:to-blue-800">
        {/* Background Pattern */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container relative mx-auto px-4 py-20 text-center" dir="rtl">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            جاهز للبدء؟
          </h2>
          <p className="text-xl md:text-2xl mb-10 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            ابدأ رحلتك في بناء تطبيقات احترافية الآن. كل الأدوات التي تحتاجها في مكان واحد.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/tasks"
              className="group inline-flex items-center gap-3 bg-white text-blue-600 px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-3xl hover:scale-105"
            >
              <Zap className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              <span>ابدأ التجربة الآن</span>
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/20 transition-all duration-300"
            >
              <span>تعرف على المزيد</span>
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 dark:text-gray-500">
              مبني بـ React + TypeScript + Tailwind CSS + Node.js
            </div>
            <Link to="/about" className="text-gray-400 dark:text-gray-500 hover:text-white transition-colors">
              عن المشروع
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, features, color = 'blue' }: {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  color?: string;
}) {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600 group-hover:from-blue-600 group-hover:to-blue-700',
    purple: 'from-purple-500 to-purple-600 group-hover:from-purple-600 group-hover:to-purple-700',
    emerald: 'from-emerald-500 to-emerald-600 group-hover:from-emerald-600 group-hover:to-emerald-700',
  };

  const iconBgClasses = {
    blue: 'from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30',
    purple: 'from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30',
    emerald: 'from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-800/30',
  };

  const iconColorClasses = {
    blue: 'text-blue-600 dark:text-blue-400',
    purple: 'text-purple-600 dark:text-purple-400',
    emerald: 'text-emerald-600 dark:text-emerald-400',
  };

  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-2xl p-8 border-2 border-gray-200 dark:border-gray-700 hover:border-transparent transition-all duration-300 hover:shadow-2xl hover:-translate-y-1" dir="rtl">
      {/* Gradient Border on Hover */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${colorClasses[color as keyof typeof colorClasses]} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm`}></div>

      <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${iconBgClasses[color as keyof typeof iconBgClasses]} ${iconColorClasses[color as keyof typeof iconColorClasses]} mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
        {icon}
      </div>

      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">{description}</p>

      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
            <CheckCircle className={`w-5 h-5 ${iconColorClasses[color as keyof typeof iconColorClasses]} flex-shrink-0`} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StatCard({ number, label, icon }: { number: string; label: string; icon?: React.ReactNode }) {
  return (
    <div className="group text-center bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      {icon && (
        <div className="inline-flex items-center justify-center p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 mb-4 group-hover:scale-110 transition-transform">
          {icon}
        </div>
      )}
      <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-2">{number}</div>
      <div className="text-gray-600 dark:text-gray-400 font-medium">{label}</div>
    </div>
  );
}

function UseCaseCard({ title, description, link }: { title: string; description: string; link: string }) {
  return (
    <Link to={link} className="block group">
      <div className="relative h-full bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-600 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2" dir="rtl">
        {/* Decorative Element */}
        <div className="absolute top-6 right-6 w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg group-hover:scale-110 transition-transform"></div>

        <div className="relative">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{title}</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">{description}</p>

          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold group-hover:gap-4 transition-all">
            <span>اكتشف المزيد</span>
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
}
