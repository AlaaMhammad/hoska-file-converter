import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Clock,
  MapPin,
  Phone,
  Calendar as CalendarIcon,
  CheckCircle,
  AlertCircle,
  XCircle,
  ChevronLeft
} from 'lucide-react';

const bookingsData = [
  {
    id: 'B001',
    service: 'غسيل كامل + تلميع',
    date: '2025-01-16',
    time: '10:00 ص',
    status: 'upcoming',
    price: '150',
    carModel: 'كامري 2023',
    location: 'مغسلة النجوم - حي النخيل',
    icon: '✨'
  },
  {
    id: 'B002',
    service: 'غسيل خارجي',
    date: '2025-01-15',
    time: '02:00 م',
    status: 'completed',
    price: '50',
    carModel: 'كامري 2023',
    location: 'مغسلة النجوم - حي النخيل',
    icon: '💧'
  },
  {
    id: 'B003',
    service: 'تلميع احترافي',
    date: '2025-01-10',
    time: '11:00 ص',
    status: 'completed',
    price: '120',
    carModel: 'كامري 2023',
    location: 'مغسلة النجوم - حي النخيل',
    icon: '⭐'
  },
  {
    id: 'B004',
    service: 'غسيل كامل',
    date: '2025-01-05',
    time: '03:00 م',
    status: 'completed',
    price: '100',
    carModel: 'كامري 2023',
    location: 'مغسلة النجوم - حي النخيل',
    icon: '✨'
  },
  {
    id: 'B005',
    service: 'غسيل داخلي',
    date: '2024-12-28',
    time: '10:30 ص',
    status: 'cancelled',
    price: '70',
    carModel: 'كامري 2023',
    location: 'مغسلة النجوم - حي النخيل',
    icon: '🧽'
  }
];

const getStatusInfo = (status: string) => {
  switch (status) {
    case 'upcoming':
      return { 
        label: 'قادم', 
        icon: AlertCircle, 
        color: 'bg-blue-100 text-blue-700',
        bgColor: 'bg-blue-50'
      };
    case 'completed':
      return { 
        label: 'مكتمل', 
        icon: CheckCircle, 
        color: 'bg-green-100 text-green-700',
        bgColor: 'bg-green-50'
      };
    case 'cancelled':
      return { 
        label: 'ملغي', 
        icon: XCircle, 
        color: 'bg-red-100 text-red-700',
        bgColor: 'bg-red-50'
      };
    default:
      return { 
        label: 'غير معروف', 
        icon: AlertCircle, 
        color: 'bg-gray-100 text-gray-700',
        bgColor: 'bg-gray-50'
      };
  }
};

export function Bookings() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'history'>('upcoming');

  const upcomingBookings = bookingsData.filter(b => b.status === 'upcoming');
  const historyBookings = bookingsData.filter(b => b.status !== 'upcoming');

  const displayBookings = activeTab === 'upcoming' ? upcomingBookings : historyBookings;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white p-6">
        <h1 className="text-2xl mb-2">حجوزاتي</h1>
        <p className="text-blue-100">تابع حجوزاتك الحالية والسابقة</p>
      </div>

      {/* Stats */}
      <div className="p-4 bg-white border-b border-gray-200">
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <div className="text-2xl mb-1">{upcomingBookings.length}</div>
            <p className="text-xs text-gray-600">حجز قادم</p>
          </div>
          <div className="text-center">
            <div className="text-2xl text-green-600 mb-1">
              {bookingsData.filter(b => b.status === 'completed').length}
            </div>
            <p className="text-xs text-gray-600">مكتمل</p>
          </div>
          <div className="text-center">
            <div className="text-2xl text-blue-600 mb-1">
              {bookingsData.reduce((acc, b) => acc + parseInt(b.price), 0)}
            </div>
            <p className="text-xs text-gray-600">إجمالي ريال</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 bg-white sticky top-0 z-10">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`flex-1 py-3 ${
            activeTab === 'upcoming'
              ? 'border-b-2 border-blue-600 text-blue-600'
              : 'text-gray-600'
          }`}
        >
          الحجوزات القادمة ({upcomingBookings.length})
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 py-3 ${
            activeTab === 'history'
              ? 'border-b-2 border-blue-600 text-blue-600'
              : 'text-gray-600'
          }`}
        >
          السجل ({historyBookings.length})
        </button>
      </div>

      {/* Bookings List */}
      <div className="p-4 space-y-4">
        {displayBookings.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="mb-2">لا توجد حجوزات</h3>
            <p className="text-gray-600 mb-4">
              {activeTab === 'upcoming' 
                ? 'ليس لديك أي حجوزات قادمة حالياً'
                : 'ليس لديك أي حجوزات سابقة'
              }
            </p>
            <Button>احجز الآن</Button>
          </div>
        ) : (
          displayBookings.map((booking) => {
            const statusInfo = getStatusInfo(booking.status);
            const StatusIcon = statusInfo.icon;
            
            return (
              <Card key={booking.id} className={`overflow-hidden ${statusInfo.bgColor}`}>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="text-4xl">{booking.icon}</div>
                      <div>
                        <h3 className="mb-1">{booking.service}</h3>
                        <p className="text-xs text-gray-600">رقم الحجز: {booking.id}</p>
                      </div>
                    </div>
                    <Badge className={statusInfo.color}>
                      <StatusIcon className="size-3 ml-1" />
                      {statusInfo.label}
                    </Badge>
                  </div>

                  <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <CalendarIcon className="size-4 text-gray-500" />
                      <span>{booking.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Clock className="size-4 text-gray-500" />
                      <span>{booking.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <MapPin className="size-4 text-gray-500" />
                      <span>{booking.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-gray-600 mb-1">المبلغ الإجمالي</div>
                      <div className="text-xl text-blue-600">{booking.price} ريال</div>
                    </div>
                    <div className="flex gap-2">
                      {booking.status === 'upcoming' && (
                        <>
                          <Button variant="outline" size="sm">إلغاء</Button>
                          <Button size="sm">التفاصيل</Button>
                        </>
                      )}
                      {booking.status === 'completed' && (
                        <>
                          <Button variant="outline" size="sm">تقييم</Button>
                          <Button size="sm">إعادة الحجز</Button>
                        </>
                      )}
                      {booking.status === 'cancelled' && (
                        <Button size="sm">إعادة الحجز</Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>

      {/* Quick Actions */}
      {displayBookings.length > 0 && (
        <div className="p-4">
          <Button className="w-full gap-2">
            <CalendarIcon className="size-5" />
            حجز جديد
          </Button>
        </div>
      )}
    </div>
  );
}
