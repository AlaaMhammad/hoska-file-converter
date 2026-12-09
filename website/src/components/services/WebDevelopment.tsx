import { Code, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

interface WebDevelopmentProps {
  onNavigate?: (page: string) => void;
}

export function WebDevelopment({ onNavigate }: WebDevelopmentProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16" dir="rtl">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6">
            <Code className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-4xl mb-4 text-gray-900">
            تطوير تطبيقات الويب الاحترافية - Hoska Dev الجزائر
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 underline">Hoska Dev</a> شركة جزائرية رائدة في تطوير مواقع وتطبيقات الويب باستخدام أحدث التقنيات والأدوات البرمجية العالمية
          </p>
          <p className="text-sm text-gray-500 max-w-2xl mx-auto">
            نقدم خدمات تطوير الويب في الجزائر باستخدام React, Next.js, Vue.js, Node.js والمزيد من التقنيات الحديثة لإنشاء مواقع سريعة وآمنة ومتجاوبة
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Features */}
          <Card className="p-8">
            <h2 className="text-2xl mb-6 text-gray-900">ماذا نقدم؟</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">تطبيقات ويب متقدمة</h3>
                  <p className="text-gray-600 text-sm">باستخدام React, Next.js, Vue.js وأحدث الأطر البرمجية</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">مواقع تجارية</h3>
                  <p className="text-gray-600 text-sm">متاجر إلكترونية، بوابات إلكترونية، ومنصات B2B/B2C</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">تصميم متجاوب</h3>
                  <p className="text-gray-600 text-sm">يعمل بسلاسة على جميع الأجهزة والشاشات</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">أداء عالي وسرعة تحميل</h3>
                  <p className="text-gray-600 text-sm">تحسين الأداء وتجربة مستخدم سلسة</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">تحسين محركات البحث SEO</h3>
                  <p className="text-gray-600 text-sm">ظهور أفضل في نتائج البحث</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">أمان وحماية</h3>
                  <p className="text-gray-600 text-sm">تطبيق أفضل معايير الأمان والحماية</p>
                </div>
              </li>
            </ul>
          </Card>

          {/* Technologies */}
          <Card className="p-8">
            <h2 className="text-2xl mb-6 text-gray-900">التقنيات المستخدمة</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg mb-3 text-gray-700">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm">React</span>
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm">Next.js</span>
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm">Vue.js</span>
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm">TypeScript</span>
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm">Tailwind CSS</span>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg mb-3 text-gray-700">Backend</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm">Node.js</span>
                  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm">Express</span>
                  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm">NestJS</span>
                  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm">Python</span>
                  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm">Django</span>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg mb-3 text-gray-700">قواعد البيانات</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm">PostgreSQL</span>
                  <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm">MongoDB</span>
                  <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm">MySQL</span>
                  <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm">Redis</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Process Section */}
        <Card className="p-8 mb-12">
          <h2 className="text-2xl mb-8 text-center text-gray-900">مراحل العمل</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-blue-600">1</span>
              </div>
              <h3 className="text-lg mb-2">التخطيط</h3>
              <p className="text-sm text-gray-600">دراسة المتطلبات ووضع خطة العمل</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-blue-600">2</span>
              </div>
              <h3 className="text-lg mb-2">التصميم</h3>
              <p className="text-sm text-gray-600">تصميم الواجهات وتجربة المستخدم</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-blue-600">3</span>
              </div>
              <h3 className="text-lg mb-2">التطوير</h3>
              <p className="text-sm text-gray-600">برمجة وتنفيذ التطبيق</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-blue-600">4</span>
              </div>
              <h3 className="text-lg mb-2">الإطلاق</h3>
              <p className="text-sm text-gray-600">نشر التطبيق والدعم المستمر</p>
            </div>
          </div>
        </Card>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl mb-4">هل لديك مشروع؟</h2>
          <p className="text-xl mb-8 opacity-90">دعنا نحوله إلى واقع رقمي احترافي</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              size="lg" 
              variant="secondary" 
              className="gap-2"
              onClick={() => window.open('https://wa.me/213774393983?text=Hello Hoska Dev, I\'m interested in Web Development services from the PDF Processing website 🚀', '_blank')}
            >
              <span>تواصل معنا الآن</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 hover:bg-white/20 text-white border-white/30"
              onClick={() => onNavigate?.('home')}
            >
              العودة للرئيسية
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}