import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  User,
  Phone,
  Mail,
  Car,
  MapPin,
  Bell,
  CreditCard,
  Shield,
  HelpCircle,
  Settings,
  LogOut,
  ChevronLeft,
  Star,
  Gift,
  Calendar
} from 'lucide-react';

export function Profile() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Profile */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 pb-20">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl">حسابي</h1>
          <Button variant="ghost" className="text-white hover:bg-white/20">
            <Settings className="size-5" />
          </Button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="px-4 -mt-16 mb-6">
        <Card className="p-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-3xl flex-shrink-0">
              م.أ
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl">محمد أحمد</h2>
                <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                  <Star className="size-3 ml-1 fill-yellow-700" />
                  VIP
                </Badge>
              </div>
              <p className="text-gray-600 mb-3">عميل منذ يناير 2024</p>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-xl mb-1">15</div>
                  <p className="text-xs text-gray-600">زيارة</p>
                </div>
                <div className="text-center">
                  <div className="text-xl text-yellow-600 mb-1">150</div>
                  <p className="text-xs text-gray-600">نقطة</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Star className="size-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-xl">4.9</span>
                  </div>
                  <p className="text-xs text-gray-600">التقييم</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Personal Information */}
      <div className="px-4 mb-6">
        <h3 className="text-sm text-gray-600 mb-3 px-2">المعلومات الشخصية</h3>
        <Card className="divide-y divide-gray-200">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Phone className="size-5 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">رقم الجوال</div>
                <div>+966 50 123 4567</div>
              </div>
            </div>
            <ChevronLeft className="size-5 text-gray-400" />
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Mail className="size-5 text-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">البريد الإلكتروني</div>
                <div>mohammed@email.com</div>
              </div>
            </div>
            <ChevronLeft className="size-5 text-gray-400" />
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Car className="size-5 text-purple-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">سيارتي</div>
                <div>تويوتا كامري 2023</div>
              </div>
            </div>
            <ChevronLeft className="size-5 text-gray-400" />
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <MapPin className="size-5 text-orange-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">العنوان</div>
                <div>الرياض، حي النخيل</div>
              </div>
            </div>
            <ChevronLeft className="size-5 text-gray-400" />
          </div>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="px-4 mb-6">
        <h3 className="text-sm text-gray-600 mb-3 px-2">إحصائياتك</h3>
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
            <Calendar className="size-8 text-blue-600 mb-2" />
            <div className="text-2xl mb-1">15</div>
            <p className="text-sm text-gray-600">إجمالي الزيارات</p>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100">
            <Gift className="size-8 text-green-600 mb-2" />
            <div className="text-2xl mb-1">2,450</div>
            <p className="text-sm text-gray-600">ريال موفّر</p>
          </Card>
        </div>
      </div>

      {/* Settings & Options */}
      <div className="px-4 mb-6">
        <h3 className="text-sm text-gray-600 mb-3 px-2">الإعدادات</h3>
        <Card className="divide-y divide-gray-200">
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Bell className="size-5 text-blue-600" />
              </div>
              <div className="text-right">الإشعارات</div>
            </div>
            <ChevronLeft className="size-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <CreditCard className="size-5 text-green-600" />
              </div>
              <div className="text-right">طرق الدفع</div>
            </div>
            <ChevronLeft className="size-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Shield className="size-5 text-purple-600" />
              </div>
              <div className="text-right">الخصوصية والأمان</div>
            </div>
            <ChevronLeft className="size-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <HelpCircle className="size-5 text-yellow-600" />
              </div>
              <div className="text-right">المساعدة والدعم</div>
            </div>
            <ChevronLeft className="size-5 text-gray-400" />
          </button>
        </Card>
      </div>

      {/* About */}
      <div className="px-4 mb-6">
        <h3 className="text-sm text-gray-600 mb-3 px-2">حول التطبيق</h3>
        <Card className="divide-y divide-gray-200">
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="text-right">شروط الاستخدام</div>
            <ChevronLeft className="size-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="text-right">سياسة الخصوصية</div>
            <ChevronLeft className="size-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="text-right">عن التطبيق</div>
            <ChevronLeft className="size-5 text-gray-400" />
          </button>

          <div className="p-4 text-center text-sm text-gray-500">
            الإصدار 1.0.0
          </div>
        </Card>
      </div>

      {/* Logout Button */}
      <div className="px-4 pb-8">
        <Button 
          variant="outline" 
          className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 gap-2 border-red-200"
        >
          <LogOut className="size-5" />
          تسجيل الخروج
        </Button>
      </div>
    </div>
  );
}
