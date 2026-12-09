import { MessageSquare, ArrowRight, CheckCircle2, Lightbulb, Target, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

interface TechConsultingProps {
  onNavigate?: (page: string) => void;
}

export function TechConsulting({ onNavigate }: TechConsultingProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16" dir="rtl">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-100 rounded-full mb-6">
            <MessageSquare className="w-10 h-10 text-indigo-600" />
          </div>
          <h1 className="text-4xl mb-4 text-gray-900">استشارات تقنية</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            نقدم استشارات متخصصة لمساعدتك في اتخاذ القرارات التقنية الصحيحة
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Services */}
          <Card className="p-8">
            <h2 className="text-2xl mb-6 text-gray-900">خدماتنا الاستشارية</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">استشارات التحول الرقمي</h3>
                  <p className="text-gray-600 text-sm">خطط شاملة لتحويل أعمالك إلى النظام الرقمي</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">اختيار التقنيات المناسبة</h3>
                  <p className="text-gray-600 text-sm">نساعدك في اختيار أفضل التقنيات لمشروعك</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">مراجعة البنية التقنية</h3>
                  <p className="text-gray-600 text-sm">تقييم وتحسين الأنظمة الحالية</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">تحسين الأداء والأمان</h3>
                  <p className="text-gray-600 text-sm">رفع كفاءة الأنظمة وحمايتها</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">إدارة المشاريع التقنية</h3>
                  <p className="text-gray-600 text-sm">إشراف كامل على تنفيذ المشاريع</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">تدريب الفرق</h3>
                  <p className="text-gray-600 text-sm">تأهيل فريقك على التقنيات الحديثة</p>
                </div>
              </li>
            </ul>
          </Card>

          {/* Why Choose Us */}
          <Card className="p-8">
            <h2 className="text-2xl mb-6 text-gray-900">لماذا استشاراتنا؟</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg mb-2">خبرة واسعة</h3>
                  <p className="text-sm text-gray-600">فريق من الخبراء في مختلف المجالات التقنية</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg mb-2">حلول مخصصة</h3>
                  <p className="text-sm text-gray-600">نركز على احتياجاتك الفعلية</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg mb-2">نتائج سريعة</h3>
                  <p className="text-sm text-gray-600">استشارات عملية وقابلة للتطبيق</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Process */}
        <Card className="p-8 mb-12">
          <h2 className="text-2xl mb-8 text-center text-gray-900">منهجية العمل</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-indigo-600">1</span>
              </div>
              <h3 className="text-lg mb-2">التحليل</h3>
              <p className="text-sm text-gray-600">دراسة شاملة للوضع الحالي والاحتياجات</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-indigo-600">2</span>
              </div>
              <h3 className="text-lg mb-2">التخطيط</h3>
              <p className="text-sm text-gray-600">وضع خطة استراتيجية مفصلة</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-indigo-600">3</span>
              </div>
              <h3 className="text-lg mb-2">التنفيذ</h3>
              <p className="text-sm text-gray-600">تطبيق الحلول والتوصيات</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-indigo-600">4</span>
              </div>
              <h3 className="text-lg mb-2">المتابعة</h3>
              <p className="text-sm text-gray-600">دعم مستمر وتقييم النتائج</p>
            </div>
          </div>
        </Card>

        {/* Consultation Areas */}
        <Card className="p-8 mb-12">
          <h2 className="text-2xl mb-6 text-center text-gray-900">مجالات الاستشارة</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <h3 className="text-lg mb-3 text-center">تقنيات السحابة</h3>
              <p className="text-sm text-gray-700 text-center">AWS, Azure, Google Cloud</p>
            </div>
            
            <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
              <h3 className="text-lg mb-3 text-center">الأمن السيبراني</h3>
              <p className="text-sm text-gray-700 text-center">حماية البيانات والأنظمة</p>
            </div>
            
            <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
              <h3 className="text-lg mb-3 text-center">البيانات والذكاء الاصطناعي</h3>
              <p className="text-sm text-gray-700 text-center">تحليل البيانات وML/AI</p>
            </div>
          </div>
        </Card>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl mb-4">هل تحتاج استشارة تقنية؟</h2>
          <p className="text-xl mb-8 opacity-90">نحن هنا لمساعدتك في اتخاذ القرارات الصحيحة</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              size="lg" 
              variant="secondary" 
              className="gap-2"
              onClick={() => window.open('https://wa.me/213774393983?text=Hello Hoska Dev, I\'m interested in Tech Consulting services from the PDF Processing website 🚀', '_blank')}
            >
              <span>احجز استشارة مجانية</span>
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