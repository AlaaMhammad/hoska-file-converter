import { Code, Smartphone, Briefcase, MessageSquare, Palette, Server, Globe, CheckCircle2 } from 'lucide-react';
import { Card } from './ui/card';

interface AboutSectionProps {
  onNavigate?: (page: string) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <div className="my-16 bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12" dir="rtl">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full mb-4">
          <Globe className="w-5 h-5 text-blue-600" />
          <span className="text-sm text-blue-700">نبذة عن الشركة</span>
        </div>
        <h2 className="text-3xl mb-4 text-gray-900">
          <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">
            Hoska Dev
          </a> - شركتك الموثوقة للحلول البرمجية في الجزائر
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          نحن <strong className="text-blue-600">Hoska Dev</strong>، شركة جزائرية رائدة متخصصة في تطوير البرمجيات والحلول التقنية المتقدمة. 
          نقدم خدمات احترافية في تطوير تطبيقات الويب والموبايل، تصميم واجهات المستخدم UI/UX، 
          حلول الأعمال الرقمية ERP و CRM، الاستشارات التقنية، وخدمات الاستضافة والصيانة.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Web Development */}
        <Card 
          className="p-6 hover:shadow-xl transition-all cursor-pointer group bg-white"
          onClick={() => onNavigate?.('web-development')}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Code className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg text-gray-900">تطوير تطبيقات الويب</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            تطوير مواقع وتطبيقات ويب احترافية باستخدام React, Next.js, Vue.js. 
            نقدم حلول تطوير الويب المتقدمة في الجزائر للشركات والأفراد.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded">React</span>
            <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded">Next.js</span>
            <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded">Node.js</span>
          </div>
        </Card>

        {/* Mobile Development */}
        <Card 
          className="p-6 hover:shadow-xl transition-all cursor-pointer group bg-white"
          onClick={() => onNavigate?.('mobile-development')}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Smartphone className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg text-gray-900">تطوير تطبيقات الموبايل</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            تطوير تطبيقات موبايل أصلية ومتعددة المنصات لـ iOS و Android. 
            خبراء React Native و Flutter في الجزائر لإنشاء تطبيقات موبايل احترافية.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded">React Native</span>
            <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded">Flutter</span>
            <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded">Swift</span>
          </div>
        </Card>

        {/* Business Solutions */}
        <Card 
          className="p-6 hover:shadow-xl transition-all cursor-pointer group bg-white"
          onClick={() => onNavigate?.('business-solutions')}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Briefcase className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-lg text-gray-900">حلول الأعمال الرقمية</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            أنظمة ERP و CRM متكاملة، إدارة المخزون، أتمتة الأعمال والتحول الرقمي. 
            حلول أعمال رقمية متقدمة للشركات في الجزائر.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-xs bg-orange-50 text-orange-600 px-2 py-1 rounded">ERP</span>
            <span className="text-xs bg-orange-50 text-orange-600 px-2 py-1 rounded">CRM</span>
            <span className="text-xs bg-orange-50 text-orange-600 px-2 py-1 rounded">Automation</span>
          </div>
        </Card>

        {/* Tech Consulting */}
        <Card 
          className="p-6 hover:shadow-xl transition-all cursor-pointer group bg-white"
          onClick={() => onNavigate?.('tech-consulting')}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-lg text-gray-900">استشارات تقنية</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            استشارات تقنية متخصصة في التحول الرقمي، اختيار التقنيات المناسبة، 
            مراجعة البنية التقنية وإدارة المشاريع التكنولوجية في الجزائر.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded">استشارات IT</span>
            <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded">التحول الرقمي</span>
          </div>
        </Card>

        {/* UI/UX Design */}
        <Card 
          className="p-6 hover:shadow-xl transition-all cursor-pointer group bg-white"
          onClick={() => onNavigate?.('ui-design')}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Palette className="w-6 h-6 text-pink-600" />
            </div>
            <h3 className="text-lg text-gray-900">تصميم واجهات المستخدم</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            تصميم واجهات مستخدم UI وتجربة مستخدم UX احترافية للمواقع والتطبيقات. 
            خدمات تصميم Figma و Adobe XD في الجزائر.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-xs bg-pink-50 text-pink-600 px-2 py-1 rounded">UI/UX</span>
            <span className="text-xs bg-pink-50 text-pink-600 px-2 py-1 rounded">Figma</span>
            <span className="text-xs bg-pink-50 text-pink-600 px-2 py-1 rounded">Adobe XD</span>
          </div>
        </Card>

        {/* Hosting & Maintenance */}
        <Card 
          className="p-6 hover:shadow-xl transition-all cursor-pointer group bg-white"
          onClick={() => onNavigate?.('hosting-maintenance')}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Server className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-lg text-gray-900">استضافة وصيانة</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            استضافة سحابية على AWS و Azure، صيانة دورية، نسخ احتياطي ومراقبة 24/7. 
            خدمات استضافة مواقع موثوقة في الجزائر.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-xs bg-teal-50 text-teal-600 px-2 py-1 rounded">AWS</span>
            <span className="text-xs bg-teal-50 text-teal-600 px-2 py-1 rounded">Azure</span>
            <span className="text-xs bg-teal-50 text-teal-600 px-2 py-1 rounded">SSL</span>
          </div>
        </Card>
      </div>

      {/* Why Choose Hoska Dev */}
      <div className="bg-white rounded-2xl p-8 shadow-sm">
        <h3 className="text-2xl mb-6 text-center text-gray-900">
          لماذا تختار <span className="text-blue-600">Hoska Dev</span> للحلول البرمجية؟
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-lg mb-1 text-gray-900">خبرة جزائرية محلية</h4>
              <p className="text-sm text-gray-600">
                فريق جزائري متخصص يفهم احتياجات السوق المحلي والعربي مع معايير عالمية
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-lg mb-1 text-gray-900">تقنيات حديثة</h4>
              <p className="text-sm text-gray-600">
                نستخدم أحدث التقنيات البرمجية: React, Node.js, Flutter, AWS والمزيد
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-lg mb-1 text-gray-900">أسعار تنافسية</h4>
              <p className="text-sm text-gray-600">
                أفضل الأسعار في الجزائر مع جودة عالية وخدمة ما بعد البيع ممتازة
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center mt-8">
        <p className="text-gray-600 mb-4">
          زوروا موقعنا الرسمي للمزيد من المعلومات والمشاريع السابقة
        </p>
        <a 
          href="https://hoskadev.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-all hover:scale-105"
        >
          <span>زيارة موقع Hoska Dev</span>
          <Globe className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
