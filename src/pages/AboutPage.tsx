import { Link } from 'react-router-dom';
import { ArrowLeft, Code, Database, Zap, Github, FileText, BookOpen } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b-2 border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            العودة للرئيسية
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            عن المشروع
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl">
            قالب CRUD احترافي مفتوح المصدر، مصمم لتسريع عملية التطوير وتبسيط بناء تطبيقات إدارة البيانات
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* About Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 p-8 md:p-12 mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              ما هو هذا المشروع؟
            </h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
              <p>
                <strong>قالب CRUD</strong> هو قالب متكامل مصمم خصيصاً لمساعدة المطورين على بناء تطبيقات إدارة البيانات بسرعة وكفاءة. يوفر المشروع جميع المكونات الأساسية التي تحتاجها لتطبيق CRUD (Create, Read, Update, Delete) كامل الوظائف.
              </p>
              <p>
                تم بناء هذا القالب باستخدام أحدث التقنيات والممارسات في تطوير الويب الحديث، مع التركيز على إمكانية إعادة الاستخدام والمرونة.
              </p>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 p-8 md:p-12 mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              التقنيات المستخدمة
            </h2>

            <div className="space-y-6">
              <TechSection
                icon={<Code className="w-8 h-8 text-blue-600 dark:text-blue-500" />}
                title="Frontend"
                items={[
                  { name: 'React 18', description: 'مكتبة بناء واجهات المستخدم' },
                  { name: 'TypeScript', description: 'JavaScript مع أنواع ثابتة' },
                  { name: 'Tailwind CSS', description: 'إطار عمل CSS utility-first' },
                  { name: 'React Router', description: 'التنقل بين الصفحات' },
                  { name: 'Vite', description: 'أداة بناء سريعة' }
                ]}
              />

              <TechSection
                icon={<Database className="w-8 h-8 text-blue-600 dark:text-blue-500" />}
                title="Backend"
                items={[
                  { name: 'Node.js', description: 'بيئة تشغيل JavaScript' },
                  { name: 'Express', description: 'إطار عمل الخادم' },
                  { name: 'SQLite', description: 'قاعدة بيانات محلية خفيفة' },
                  { name: 'REST API', description: 'واجهة برمجية موحدة' }
                ]}
              />
            </div>
          </div>

          {/* Features */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 p-8 md:p-12 mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              المميزات الرئيسية
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <FeatureItem text="5 صفحات كاملة ومتكاملة" />
              <FeatureItem text="Backend API جاهز للاستخدام" />
              <FeatureItem text="قاعدة بيانات SQLite" />
              <FeatureItem text="واجهة مستخدم محسّنة" />
              <FeatureItem text="بحث وتصفية متقدم" />
              <FeatureItem text="Responsive Design" />
              <FeatureItem text="TypeScript Support" />
              <FeatureItem text="توثيق شامل بالعربية" />
            </div>
          </div>

          {/* Use Cases */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 p-8 md:p-12 mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              حالات الاستخدام المثالية
            </h2>

            <div className="space-y-4 text-gray-700 dark:text-gray-300 text-lg">
              <UseCaseItem
                title="المشاريع التعليمية"
                description="مثالي للتعلم والتدريب على عمليات CRUD وبناء تطبيقات Full-Stack"
              />
              <UseCaseItem
                title="التطبيقات الداخلية"
                description="أساس متين لبناء أدوات إدارة بيانات داخلية للشركات"
              />
              <UseCaseItem
                title="النماذج الأولية (Prototypes)"
                description="إنشاء نماذج تجريبية سريعة لأفكارك ومشاريعك"
              />
              <UseCaseItem
                title="إدارة المحتوى"
                description="بناء لوحات تحكم بسيطة لإدارة أنواع مختلفة من المحتوى"
              />
            </div>
          </div>

          {/* Resources */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl border-2 border-blue-200 dark:border-blue-800 p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              الموارد والتوثيق
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <ResourceCard
                icon={<FileText className="w-6 h-6" />}
                title="README.md"
                description="التوثيق الكامل للمشروع"
              />
              <ResourceCard
                icon={<Zap className="w-6 h-6" />}
                title="QUICKSTART.md"
                description="دليل البدء السريع"
              />
              <ResourceCard
                icon={<BookOpen className="w-6 h-6" />}
                title="كيفية_التشغيل.md"
                description="دليل تفصيلي خطوة بخطوة"
              />
              <ResourceCard
                icon={<Github className="w-6 h-6" />}
                title="المصدر المفتوح"
                description="الكود متاح للجميع"
              />
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Link
              to="/tasks"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              جرّب القالب الآن
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function TechSection({ icon, title, items }: {
  icon: React.ReactNode;
  title: string;
  items: { name: string; description: string }[];
}) {
  return (
    <div className="border-r-4 border-blue-600 dark:border-blue-500 pr-6">
      <div className="flex items-center gap-3 mb-4">
        {icon}
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h3>
      </div>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-600 dark:bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <span className="font-semibold text-gray-900 dark:text-white">{item.name}</span>
              <span className="text-gray-600 dark:text-gray-400"> - {item.description}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
      <div className="w-2 h-2 bg-blue-600 dark:bg-blue-500 rounded-full flex-shrink-0"></div>
      <span className="text-gray-700 dark:text-gray-300 font-medium">{text}</span>
    </div>
  );
}

function UseCaseItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="border-r-4 border-blue-600 dark:border-blue-500 pr-6 py-2">
      <h4 className="font-bold text-gray-900 dark:text-white mb-1">{title}</h4>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
}

function ResourceCard({ icon, title, description }: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border-2 border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
      <div className="flex items-center gap-3 mb-2 text-blue-600 dark:text-blue-500">
        {icon}
        <h4 className="font-bold text-gray-900 dark:text-white">{title}</h4>
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{description}</p>
    </div>
  );
}
