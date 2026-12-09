import { Server, ArrowRight, CheckCircle2, Clock, Shield, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

interface HostingMaintenanceProps {
  onNavigate?: (page: string) => void;
}

export function HostingMaintenance({ onNavigate }: HostingMaintenanceProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16" dir="rtl">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-teal-100 rounded-full mb-6">
            <Server className="w-10 h-10 text-teal-600" />
          </div>
          <h1 className="text-4xl mb-4 text-gray-900">خدمات الاستضافة والصيانة</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            استضافة موثوقة وصيانة دائمة لضمان عمل موقعك وتطبيقك بسلاسة
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Hosting Services */}
          <Card className="p-8">
            <h2 className="text-2xl mb-6 text-gray-900">خدمات الاستضافة</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">استضافة سحابية Cloud Hosting</h3>
                  <p className="text-gray-600 text-sm">AWS, Azure, Google Cloud - أداء عالي وقابلية التوسع</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">خوادم مخصصة VPS/Dedicated</h3>
                  <p className="text-gray-600 text-sm">موارد كاملة لمشاريعك الكبيرة</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">استضافة تطبيقات</h3>
                  <p className="text-gray-600 text-sm">Vercel, Netlify, Heroku للتطبيقات الحديثة</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">شهادات SSL مجانية</h3>
                  <p className="text-gray-600 text-sm">تأمين كامل لموقعك بروتوكول HTTPS</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">نسخ احتياطي يومي</h3>
                  <p className="text-gray-600 text-sm">حماية كاملة لبياناتك</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">CDN عالمي</h3>
                  <p className="text-gray-600 text-sm">تسريع الموقع في جميع أنحاء العالم</p>
                </div>
              </li>
            </ul>
          </Card>

          {/* Maintenance Services */}
          <Card className="p-8">
            <h2 className="text-2xl mb-6 text-gray-900">خدمات الصيانة</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">مراقبة على مدار الساعة</h3>
                  <p className="text-gray-600 text-sm">24/7 للتأكد من عمل الموقع دون توقف</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">تحديثات أمنية</h3>
                  <p className="text-gray-600 text-sm">تحديث دوري لحماية الموقع من الثغرات</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">تحسين الأداء</h3>
                  <p className="text-gray-600 text-sm">رفع سرعة التحميل وتحسين الاستجابة</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">إصلاح الأخطاء</h3>
                  <p className="text-gray-600 text-sm">حل سريع لأي مشاكل تقنية</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">تقارير شهرية</h3>
                  <p className="text-gray-600 text-sm">إحصائيات وتحليلات مفصلة</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">دعم فني مباشر</h3>
                  <p className="text-gray-600 text-sm">فريق متواجد للرد على استفساراتك</p>
                </div>
              </li>
            </ul>
          </Card>
        </div>

        {/* Features */}
        <Card className="p-8 mb-12">
          <h2 className="text-2xl mb-8 text-center text-gray-900">لماذا خدماتنا؟</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Zap className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg mb-2">أداء فائق</h3>
              <p className="text-sm text-gray-600">خوادم سريعة وتقنيات تسريع حديثة</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg mb-2">أمان قوي</h3>
              <p className="text-sm text-gray-600">حماية متعددة الطبقات من الهجمات</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg mb-2">توفر عالي 99.9%</h3>
              <p className="text-sm text-gray-600">موقعك متاح دائماً للزوار</p>
            </div>
          </div>
        </Card>

        {/* Pricing Plans */}
        <Card className="p-8 mb-12">
          <h2 className="text-2xl mb-8 text-center text-gray-900">الباقات</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border-2 border-gray-200 rounded-xl hover:border-teal-500 transition-colors">
              <h3 className="text-xl mb-2 text-center">الأساسية</h3>
              <p className="text-center text-gray-600 text-sm mb-4">للمواقع الصغيرة</p>
              <ul className="space-y-2 text-sm mb-6">
                <li>✓ استضافة مشتركة</li>
                <li>✓ شهادة SSL</li>
                <li>✓ نسخ احتياطي أسبوعي</li>
                <li>✓ دعم فني</li>
              </ul>
            </div>
            
            <div className="p-6 border-2 border-teal-500 rounded-xl bg-teal-50 relative">
              <div className="absolute -top-3 right-1/2 transform translate-x-1/2 bg-teal-500 text-white px-4 py-1 rounded-full text-sm">
                الأكثر طلباً
              </div>
              <h3 className="text-xl mb-2 text-center">المتقدمة</h3>
              <p className="text-center text-gray-600 text-sm mb-4">للشركات</p>
              <ul className="space-y-2 text-sm mb-6">
                <li>✓ استضافة سحابية</li>
                <li>✓ CDN عالمي</li>
                <li>✓ نسخ احتياطي يومي</li>
                <li>✓ صيانة شهرية</li>
                <li>✓ تحسين الأداء</li>
              </ul>
            </div>
            
            <div className="p-6 border-2 border-gray-200 rounded-xl hover:border-teal-500 transition-colors">
              <h3 className="text-xl mb-2 text-center">المؤسسات</h3>
              <p className="text-center text-gray-600 text-sm mb-4">حلول مخصصة</p>
              <ul className="space-y-2 text-sm mb-6">
                <li>✓ خوادم مخصصة</li>
                <li>✓ مراقبة 24/7</li>
                <li>✓ دعم أولوية</li>
                <li>✓ استشارات مجانية</li>
                <li>✓ SLA مضمون</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-teal-600 to-cyan-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl mb-4">جاهز لاستضافة موقعك؟</h2>
          <p className="text-xl mb-8 opacity-90">نوفر لك استضافة موثوقة وصيانة دائمة</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              size="lg" 
              variant="secondary" 
              className="gap-2"
              onClick={() => window.open('https://wa.me/213774393983?text=Hello Hoska Dev, I\'m interested in Hosting and Maintenance services from the PDF Processing website 🚀', '_blank')}
            >
              <span>احصل على عرض سعر</span>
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