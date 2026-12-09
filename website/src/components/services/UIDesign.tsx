import { Palette, ArrowRight, CheckCircle2, Sparkles, Eye, Layout } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

interface UIDesignProps {
  onNavigate?: (page: string) => void;
}

export function UIDesign({ onNavigate }: UIDesignProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16" dir="rtl">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-pink-100 rounded-full mb-6">
            <Palette className="w-10 h-10 text-pink-600" />
          </div>
          <h1 className="text-4xl mb-4 text-gray-900">تصميم واجهات المستخدم</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            تصاميم جذابة وعصرية تخلق تجربة مستخدم استثنائية
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Services */}
          <Card className="p-8">
            <h2 className="text-2xl mb-6 text-gray-900">خدمات التصميم</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-pink-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">تصميم واجهات UI</h3>
                  <p className="text-gray-600 text-sm">تصاميم جذابة ومتناسقة لجميع الشاشات</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-pink-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">تجربة المستخدم UX</h3>
                  <p className="text-gray-600 text-sm">تصميم رحلة مستخدم سلسة وبديهية</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-pink-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">هوية بصرية</h3>
                  <p className="text-gray-600 text-sm">شعارات، ألوان، خطوط ونظام تصميم متكامل</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-pink-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">نماذج تفاعلية Prototypes</h3>
                  <p className="text-gray-600 text-sm">نماذج قابلة للتفاعل قبل البرمجة</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-pink-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">تصميم متجاوب</h3>
                  <p className="text-gray-600 text-sm">يتكيف مع جميع أحجام الشاشات</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-pink-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">نظام تصميم Design System</h3>
                  <p className="text-gray-600 text-sm">مكتبة موحدة من المكونات القابلة لإعادة الاستخدام</p>
                </div>
              </li>
            </ul>
          </Card>

          {/* Design Principles */}
          <Card className="p-8">
            <h2 className="text-2xl mb-6 text-gray-900">مبادئ التصميم</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Eye className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg mb-2">جاذبية بصرية</h3>
                  <p className="text-sm text-gray-600">تصاميم عصرية تجذب الانتباه</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Layout className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg mb-2">سهولة الاستخدام</h3>
                  <p className="text-sm text-gray-600">واجهات بديهية وسهلة الفهم</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg mb-2">تجربة مميزة</h3>
                  <p className="text-sm text-gray-600">كل تفاصيل التصميم مدروسة بعناية</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Tools */}
        <Card className="p-8 mb-12">
          <h2 className="text-2xl mb-8 text-center text-gray-900">أدوات التصميم</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
              <div className="text-4xl mb-3">🎨</div>
              <h3 className="text-lg">Figma</h3>
            </div>
            
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <div className="text-4xl mb-3">✨</div>
              <h3 className="text-lg">Adobe XD</h3>
            </div>
            
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
              <div className="text-4xl mb-3">🎭</div>
              <h3 className="text-lg">Sketch</h3>
            </div>
            
            <div className="text-center p-6 bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl">
              <div className="text-4xl mb-3">🖌️</div>
              <h3 className="text-lg">Illustrator</h3>
            </div>
          </div>
        </Card>

        {/* Design Types */}
        <Card className="p-8 mb-12">
          <h2 className="text-2xl mb-6 text-center text-gray-900">أنواع التصاميم</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <h3 className="text-lg mb-3 text-center">تطبيقات الويب</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• لوحات تحكم Dashboard</li>
                <li>• منصات SaaS</li>
                <li>• مواقع تجارية</li>
                <li>• بوابات إلكترونية</li>
              </ul>
            </div>
            
            <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
              <h3 className="text-lg mb-3 text-center">تطبيقات الموبايل</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• تطبيقات iOS</li>
                <li>• تطبيقات Android</li>
                <li>• تطبيقات متعددة المنصات</li>
                <li>• تطبيقات الأعمال</li>
              </ul>
            </div>
            
            <div className="p-6 bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl">
              <h3 className="text-lg mb-3 text-center">الهوية البصرية</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• تصميم الشعارات</li>
                <li>• دليل الهوية</li>
                <li>• مواد تسويقية</li>
                <li>• قوالب ونماذج</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl mb-4">لديك فكرة تحتاج تصميم؟</h2>
          <p className="text-xl mb-8 opacity-90">دعنا نحولها إلى تصميم جذاب واحترافي</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              size="lg" 
              variant="secondary" 
              className="gap-2"
              onClick={() => window.open('https://wa.me/213774393983?text=Hello Hoska Dev, I\'m interested in UI/UX Design services from the PDF Processing website 🚀', '_blank')}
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