import { Smartphone, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

interface MobileDevelopmentProps {
  onNavigate?: (page: string) => void;
}

export function MobileDevelopment({ onNavigate }: MobileDevelopmentProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16" dir="rtl">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <Smartphone className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-4xl mb-4 text-gray-900">تطوير تطبيقات الموبايل</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            تطبيقات موبايل احترافية لنظامي iOS و Android بأحدث التقنيات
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
                  <h3 className="text-lg mb-1">تطبيقات أصلية Native</h3>
                  <p className="text-gray-600 text-sm">Swift لـ iOS و Kotlin لـ Android للأداء الأمثل</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">تطبيقات متعددة المنصات</h3>
                  <p className="text-gray-600 text-sm">باستخدام React Native و Flutter - كود واحد لكل المنصات</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">تصميم متجاوب</h3>
                  <p className="text-gray-600 text-sm">يتكيف مع جميع أحجام الشاشات والأجهزة</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">أداء عالي</h3>
                  <p className="text-gray-600 text-sm">تحميل سريع واستجابة فورية</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">ربط مع الخدمات السحابية</h3>
                  <p className="text-gray-600 text-sm">Firebase, AWS, Azure والمزيد</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">دعم الإشعارات Push</h3>
                  <p className="text-gray-600 text-sm">إشعارات فورية للمستخدمين</p>
                </div>
              </li>
            </ul>
          </Card>

          {/* Technologies */}
          <Card className="p-8">
            <h2 className="text-2xl mb-6 text-gray-900">التقنيات المستخدمة</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg mb-3 text-gray-700">تطوير متعدد المنصات</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm">React Native</span>
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm">Flutter</span>
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm">Ionic</span>
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm">Capacitor</span>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg mb-3 text-gray-700">تطوير أصلي Native</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm">Swift (iOS)</span>
                  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm">Kotlin (Android)</span>
                  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm">SwiftUI</span>
                  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm">Jetpack Compose</span>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg mb-3 text-gray-700">الخدمات السحابية</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm">Firebase</span>
                  <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm">AWS Amplify</span>
                  <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm">Supabase</span>
                  <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm">Azure</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* App Types */}
        <Card className="p-8 mb-12">
          <h2 className="text-2xl mb-8 text-center text-gray-900">أنواع التطبيقات</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <h3 className="text-lg mb-3 text-center">تطبيقات تجارية</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• متاجر إلكترونية</li>
                <li>• تطبيقات توصيل</li>
                <li>• حجز وطلبات</li>
                <li>• نقاط بيع POS</li>
              </ul>
            </div>
            
            <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
              <h3 className="text-lg mb-3 text-center">تطبيقات اجتماعية</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• شبكات تواصل</li>
                <li>• محادثات ومراسلة</li>
                <li>• مشاركة المحتوى</li>
                <li>• مجتمعات</li>
              </ul>
            </div>
            
            <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
              <h3 className="text-lg mb-3 text-center">تطبيقات خدمية</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• تطبيقات صحية</li>
                <li>• تعليمية</li>
                <li>• مالية وبنكية</li>
                <li>• إدارة مشاريع</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl mb-4">هل لديك فكرة تطبيق؟</h2>
          <p className="text-xl mb-8 opacity-90">نحولها إلى تطبيق احترافي على متجري App Store و Google Play</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              size="lg" 
              variant="secondary" 
              className="gap-2"
              onClick={() => window.open('https://wa.me/213774393983?text=Hello Hoska Dev, I\'m interested in Mobile Development services from the PDF Processing website 🚀', '_blank')}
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