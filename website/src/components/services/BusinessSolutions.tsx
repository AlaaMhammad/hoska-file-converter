import { Briefcase, ArrowRight, CheckCircle2, TrendingUp, Users, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

interface BusinessSolutionsProps {
  onNavigate?: (page: string) => void;
}

export function BusinessSolutions({ onNavigate }: BusinessSolutionsProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16" dir="rtl">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-100 rounded-full mb-6">
            <Briefcase className="w-10 h-10 text-orange-600" />
          </div>
          <h1 className="text-4xl mb-4 text-gray-900">حلول الأعمال الرقمية</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            حلول تقنية متكاملة لتحويل أعمالك إلى المستوى الرقمي وزيادة الإنتاجية
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Solutions */}
          <Card className="p-8">
            <h2 className="text-2xl mb-6 text-gray-900">حلولنا الرقمية</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">أنظمة إدارة الموارد ERP</h3>
                  <p className="text-gray-600 text-sm">إدارة شاملة للموارد والعمليات في مكان واحد</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">أنظمة إدارة العملاء CRM</h3>
                  <p className="text-gray-600 text-sm">تتبع وإدارة علاقات العملاء بفعالية</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">أتمتة العمليات</h3>
                  <p className="text-gray-600 text-sm">تقليل الجهد اليدوي وزيادة الكفاءة</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">أنظمة المخزون والمبيعات</h3>
                  <p className="text-gray-600 text-sm">إدارة ذكية للمخزون ونقاط البيع</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">منصات B2B و B2C</h3>
                  <p className="text-gray-600 text-sm">بوابات تجارية للشركات والعملاء</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg mb-1">تحليلات ولوحات تحكم</h3>
                  <p className="text-gray-600 text-sm">رؤى واضحة لأداء الأعمال</p>
                </div>
              </li>
            </ul>
          </Card>

          {/* Benefits */}
          <Card className="p-8">
            <h2 className="text-2xl mb-6 text-gray-900">الفوائد</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg mb-2">زيادة الإنتاجية</h3>
                  <p className="text-sm text-gray-600">تحسين سير العمل وتقليل الوقت المهدر</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg mb-2">تحسين تجربة العملاء</h3>
                  <p className="text-sm text-gray-600">خدمة أفضل وأسرع للعملاء</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg mb-2">أمان ومرونة</h3>
                  <p className="text-sm text-gray-600">حلول آمنة قابلة للتوسع حسب نمو أعمالك</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Industries */}
        <Card className="p-8 mb-12">
          <h2 className="text-2xl mb-8 text-center text-gray-900">القطاعات التي نخدمها</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl text-center">
              <p className="text-sm">🏪 التجزئة والبيع</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl text-center">
              <p className="text-sm">🏭 التصنيع</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl text-center">
              <p className="text-sm">🏥 الصحة</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl text-center">
              <p className="text-sm">🎓 التعليم</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-xl text-center">
              <p className="text-sm">🏨 الضيافة</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl text-center">
              <p className="text-sm">🏦 المالية</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl text-center">
              <p className="text-sm">🚚 اللوجستيات</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl text-center">
              <p className="text-sm">🏗️ العقارات</p>
            </div>
          </div>
        </Card>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl mb-4">جاهز لتحويل أعمالك رقمياً؟</h2>
          <p className="text-xl mb-8 opacity-90">دعنا نساعدك في بناء حل مخصص لاحتياجاتك</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              size="lg" 
              variant="secondary" 
              className="gap-2"
              onClick={() => window.open('https://wa.me/213774393983?text=Hello Hoska Dev, I\'m interested in Business Solutions from the PDF Processing website 🚀', '_blank')}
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