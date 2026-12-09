import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { 
  MapPin, 
  Star, 
  ChevronLeft,
  Sparkles,
  Clock,
  TrendingUp,
  Gift,
  Calendar
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface HomeProps {
  setCurrentPage: (page: string) => void;
}

const quickServices = [
  {
    id: 1,
    name: 'غسيل سريع',
    price: '50',
    duration: '30 دقيقة',
    icon: '💧',
  },
  {
    id: 2,
    name: 'غسيل كامل',
    price: '100',
    duration: '60 دقيقة',
    icon: '✨',
  },
  {
    id: 3,
    name: 'تلميع',
    price: '120',
    duration: '90 دقيقة',
    icon: '⭐',
  },
  {
    id: 4,
    name: 'باقة VIP',
    price: '300',
    duration: '3 ساعات',
    icon: '👑',
  },
];

export function Home({ setCurrentPage }: HomeProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="bg-blue-600 text-white p-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl mb-1">مرحباً، محمد 👋</h1>
            <p className="text-blue-100">اختر الخدمة المناسبة لسيارتك</p>
          </div>
          <button className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-2xl">🔔</span>
          </button>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-blue-100">
          <MapPin className="size-4" />
          <span>مغسلة النجوم - حي النخيل</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-6 -mt-6">
        {/* Promo Banner */}
        <Card className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-6 overflow-hidden relative">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Gift className="size-5" />
              <span className="text-sm">عرض خاص</span>
            </div>
            <h2 className="text-xl mb-2">خصم 20% على أول حجز!</h2>
            <p className="mb-4 text-yellow-50">استخدم كود: FIRST20</p>
            <Button className="bg-white text-orange-600 hover:bg-gray-100">
              احجز الآن
            </Button>
          </div>
          <div className="absolute -left-10 -bottom-10 text-9xl opacity-20">🎁</div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-4 text-center">
            <div className="text-2xl mb-1">15</div>
            <p className="text-xs text-gray-600">زيارة</p>
          </Card>
          <Card className="p-4 text-center bg-yellow-50">
            <div className="text-2xl mb-1">150</div>
            <p className="text-xs text-gray-600">نقطة</p>
          </Card>
          <Card className="p-4 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Star className="size-4 fill-yellow-400 text-yellow-400" />
              <span className="text-2xl">4.9</span>
            </div>
            <p className="text-xs text-gray-600">تقييمك</p>
          </Card>
        </div>

        {/* Quick Services */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg">الخدمات السريعة</h2>
            <button 
              onClick={() => setCurrentPage('services')}
              className="text-blue-600 text-sm flex items-center gap-1"
            >
              عرض الكل
              <ChevronLeft className="size-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {quickServices.map((service) => (
              <Card key={service.id} className="p-4 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">{service.icon}</div>
                <h3 className="text-sm mb-2">{service.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-xl text-blue-600">{service.price}</span>
                  <span className="text-xs text-gray-500">ريال</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-600 mb-3">
                  <Clock className="size-3" />
                  <span>{service.duration}</span>
                </div>
                <Button className="w-full" size="sm">احجز الآن</Button>
              </Card>
            ))}
          </div>
        </div>

        {/* Next Booking */}
        <Card className="p-4 border-2 border-blue-100 bg-blue-50">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="size-5 text-blue-600" />
            <h3 className="text-sm">حجزك القادم</h3>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="mb-1">غسيل كامل + تلميع</div>
              <div className="text-sm text-gray-600">غداً - 10:00 صباحاً</div>
            </div>
            <Button variant="outline" size="sm">
              التفاصيل
            </Button>
          </div>
        </Card>

        {/* Popular Services Banner */}
        <div className="relative rounded-2xl overflow-hidden h-48">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1647844834608-7e9e9fdb44b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjB3YXNoJTIwbW9iaWxlfGVufDF8fHx8MTc2MzAyMDYxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="غسيل السيارات"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="size-5" />
              <span className="text-sm">الأكثر طلباً</span>
            </div>
            <h3 className="text-xl mb-2">باقة العناية الكاملة</h3>
            <p className="text-white/90 mb-3">تنظيف شامل + تلميع + حماية</p>
            <Button className="bg-white text-blue-600 hover:bg-gray-100">
              اكتشف المزيد
            </Button>
          </div>
        </div>

        {/* Why Choose Us */}
        <div>
          <h2 className="text-lg mb-4">لماذا نحن؟</h2>
          <div className="space-y-3">
            {[
              { icon: '⚡', title: 'خدمة سريعة', desc: 'إنجاز في الوقت المحدد' },
              { icon: '✅', title: 'جودة عالية', desc: 'أفضل المنتجات والمعدات' },
              { icon: '💰', title: 'أسعار منافسة', desc: 'عروض وخصومات مستمرة' },
            ].map((item, index) => (
              <Card key={index} className="p-4 flex items-center gap-4">
                <div className="text-3xl">{item.icon}</div>
                <div className="flex-1">
                  <div className="mb-1">{item.title}</div>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}