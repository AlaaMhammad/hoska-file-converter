import { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { 
  Search,
  Clock,
  Star,
  ChevronLeft,
  Filter,
  Sparkles
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';

const servicesData = [
  {
    id: 1,
    name: 'غسيل خارجي',
    description: 'تنظيف خارجي شامل للسيارة بمواد عالية الجودة',
    price: '50',
    duration: '30',
    popular: false,
    rating: 4.8,
    icon: '💧',
    color: 'from-blue-400 to-blue-600'
  },
  {
    id: 2,
    name: 'غسيل داخلي',
    description: 'تنظيف داخلي كامل مع تعقيم ومعطرات',
    price: '70',
    duration: '45',
    popular: false,
    rating: 4.9,
    icon: '🧽',
    color: 'from-green-400 to-green-600'
  },
  {
    id: 3,
    name: 'غسيل كامل',
    description: 'غسيل داخلي وخارجي شامل',
    price: '100',
    duration: '60',
    popular: true,
    rating: 4.9,
    icon: '✨',
    color: 'from-purple-400 to-purple-600'
  },
  {
    id: 4,
    name: 'تلميع احترافي',
    description: 'تلميع وتنظيف عميق للطلاء',
    price: '120',
    duration: '90',
    popular: true,
    rating: 5.0,
    icon: '⭐',
    color: 'from-yellow-400 to-yellow-600'
  },
  {
    id: 5,
    name: 'شمع حماية',
    description: 'طبقة حماية من الشمع للحفاظ على اللمعان',
    price: '150',
    duration: '60',
    popular: false,
    rating: 4.7,
    icon: '🛡️',
    color: 'from-orange-400 to-orange-600'
  },
  {
    id: 6,
    name: 'باقة VIP الشاملة',
    description: 'غسيل كامل + تلميع + شمع + تنظيف المحرك',
    price: '300',
    duration: '180',
    popular: true,
    rating: 5.0,
    icon: '👑',
    color: 'from-red-400 to-red-600'
  }
];

export function Services() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState<any>(null);
  const [showBookingDialog, setShowBookingDialog] = useState(false);

  const filteredServices = servicesData.filter(service =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBookService = (service: any) => {
    setSelectedService(service);
    setShowBookingDialog(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white p-6">
        <h1 className="text-2xl mb-2">خدماتنا</h1>
        <p className="text-blue-100">اختر الخدمة المناسبة لسيارتك</p>
      </div>

      {/* Search & Filter */}
      <div className="p-4 bg-white border-b border-gray-200 space-y-3">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 size-5" />
          <Input
            placeholder="ابحث عن خدمة..."
            className="pr-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button variant="outline" size="sm" className="flex-shrink-0">
            الكل
          </Button>
          <Button variant="outline" size="sm" className="flex-shrink-0">
            الأكثر طلباً
          </Button>
          <Button variant="outline" size="sm" className="flex-shrink-0">
            الأعلى تقييماً
          </Button>
          <Button variant="outline" size="sm" className="flex-shrink-0 gap-2">
            <Filter className="size-4" />
            فلترة
          </Button>
        </div>
      </div>

      {/* Services List */}
      <div className="p-4 space-y-4">
        {filteredServices.map((service) => (
          <Card key={service.id} className="overflow-hidden">
            <div className={`h-24 bg-gradient-to-r ${service.color} flex items-center justify-center text-6xl`}>
              {service.icon}
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3>{service.name}</h3>
                    {service.popular && (
                      <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                        <Sparkles className="size-3 ml-1" />
                        الأكثر طلباً
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{service.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-200">
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl text-blue-600">{service.price}</span>
                    <span className="text-gray-500">ريال</span>
                  </div>
                </div>
                <div className="h-8 w-px bg-gray-200" />
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="size-4" />
                  <span>{service.duration} دقيقة</span>
                </div>
                <div className="h-8 w-px bg-gray-200" />
                <div className="flex items-center gap-1">
                  <Star className="size-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-gray-700">{service.rating}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  className="flex-1"
                  onClick={() => handleBookService(service)}
                >
                  احجز الآن
                </Button>
                <Button variant="outline" className="gap-2">
                  التفاصيل
                  <ChevronLeft className="size-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Booking Dialog */}
      <Dialog open={showBookingDialog} onOpenChange={setShowBookingDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>حجز خدمة: {selectedService?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="p-4 bg-blue-50 rounded-lg text-center">
              <div className="text-4xl mb-2">{selectedService?.icon}</div>
              <div className="text-2xl text-blue-600 mb-1">{selectedService?.price} ريال</div>
              <div className="text-sm text-gray-600">{selectedService?.duration} دقيقة</div>
            </div>

            <div className="space-y-2">
              <Label>نوع السيارة</Label>
              <Input placeholder="مثال: كامري 2023" />
            </div>

            <div className="space-y-2">
              <Label>التاريخ</Label>
              <Input type="date" />
            </div>

            <div className="space-y-2">
              <Label>الوقت المفضل</Label>
              <Input type="time" />
            </div>

            <div className="space-y-2">
              <Label>ملاحظات إضافية (اختياري)</Label>
              <Textarea placeholder="أي طلبات خاصة..." />
            </div>

            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowBookingDialog(false)}
              >
                إلغاء
              </Button>
              <Button className="flex-1">
                تأكيد الحجز
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
