import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Gift,
  Star,
  Trophy,
  Sparkles,
  Crown,
  Zap,
  Clock,
  TrendingUp
} from 'lucide-react';

const rewards = [
  {
    id: 1,
    title: 'خصم 10%',
    description: 'على أي خدمة',
    points: 50,
    icon: '🎁',
    color: 'from-blue-400 to-blue-600'
  },
  {
    id: 2,
    title: 'غسيل مجاني',
    description: 'غسيل خارجي',
    points: 100,
    icon: '💧',
    color: 'from-green-400 to-green-600'
  },
  {
    id: 3,
    title: 'خصم 20%',
    description: 'على أي خدمة',
    points: 150,
    icon: '⭐',
    color: 'from-purple-400 to-purple-600'
  },
  {
    id: 4,
    title: 'تلميع مجاني',
    description: 'جلسة تلميع كاملة',
    points: 250,
    icon: '✨',
    color: 'from-yellow-400 to-yellow-600'
  },
  {
    id: 5,
    title: 'باقة VIP',
    description: 'خدمة VIP شاملة',
    points: 500,
    icon: '👑',
    color: 'from-red-400 to-red-600'
  }
];

const recentActivity = [
  { type: 'earned', points: 10, description: 'حجز غسيل كامل', date: '2025-01-15' },
  { type: 'earned', points: 5, description: 'تقييم الخدمة', date: '2025-01-15' },
  { type: 'redeemed', points: -50, description: 'استبدال خصم 10%', date: '2025-01-10' },
  { type: 'earned', points: 15, description: 'حجز باقة VIP', date: '2025-01-05' },
  { type: 'bonus', points: 20, description: 'مكافأة العميل المميز', date: '2025-01-01' }
];

export function Loyalty() {
  const currentPoints = 150;
  const nextTierPoints = 200;
  const progress = (currentPoints / nextTierPoints) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl mb-1">برنامج المكافآت</h1>
            <p className="text-yellow-100">اكسب نقاط مع كل حجز</p>
          </div>
          <div className="text-5xl">🎁</div>
        </div>
      </div>

      {/* Points Card */}
      <div className="p-4 -mt-6">
        <Card className="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-6 overflow-hidden relative">
          <div className="absolute -right-10 -top-10 text-9xl opacity-20">⭐</div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-blue-100 mb-1">رصيدك من النقاط</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl">{currentPoints}</span>
                  <span className="text-xl text-blue-100">نقطة</span>
                </div>
              </div>
              <Badge className="bg-yellow-400 text-yellow-900 hover:bg-yellow-400">
                <Crown className="size-4 ml-1" />
                عضو ذهبي
              </Badge>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-blue-100">التقدم للمستوى التالي</span>
                <span>{nextTierPoints - currentPoints} نقطة متبقية</span>
              </div>
              <Progress value={progress} className="bg-blue-800" />
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-blue-400">
              <div className="text-center">
                <div className="text-2xl mb-1">15</div>
                <p className="text-xs text-blue-100">زيارة</p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-1">320</div>
                <p className="text-xs text-blue-100">نقطة مكتسبة</p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-1">2,450</div>
                <p className="text-xs text-blue-100">ريال موفّر</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* How to Earn */}
      <div className="p-4">
        <h2 className="text-lg mb-4">كيف تكسب النقاط؟</h2>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {[
            { icon: '🔖', title: 'كل 10 ريال', points: '+1 نقطة', color: 'bg-blue-50' },
            { icon: '⭐', title: 'تقييم الخدمة', points: '+5 نقاط', color: 'bg-purple-50' },
            { icon: '👥', title: 'دعوة صديق', points: '+20 نقطة', color: 'bg-green-50' },
            { icon: '🎂', title: 'عيد ميلادك', points: '+50 نقطة', color: 'bg-yellow-50' }
          ].map((item, index) => (
            <Card key={index} className={`p-4 ${item.color}`}>
              <div className="text-3xl mb-2">{item.icon}</div>
              <div className="text-sm mb-1">{item.title}</div>
              <div className="text-blue-600">{item.points}</div>
            </Card>
          ))}
        </div>
      </div>

      {/* Available Rewards */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg">المكافآت المتاحة</h2>
          <Badge variant="secondary">
            {rewards.filter(r => r.points <= currentPoints).length} متاح
          </Badge>
        </div>
        <div className="space-y-3">
          {rewards.map((reward) => {
            const canRedeem = currentPoints >= reward.points;
            return (
              <Card key={reward.id} className={`overflow-hidden ${!canRedeem ? 'opacity-60' : ''}`}>
                <div className={`h-20 bg-gradient-to-r ${reward.color} flex items-center justify-center text-5xl`}>
                  {reward.icon}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="mb-1">{reward.title}</h3>
                      <p className="text-sm text-gray-600">{reward.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                    <div className="flex items-center gap-2">
                      <Star className="size-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-lg">{reward.points}</span>
                      <span className="text-gray-600">نقطة</span>
                    </div>
                    <Button 
                      size="sm" 
                      disabled={!canRedeem}
                      className={!canRedeem ? 'opacity-50' : ''}
                    >
                      {canRedeem ? 'استبدل الآن' : 'غير متاح'}
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="p-4">
        <h2 className="text-lg mb-4">النشاط الأخير</h2>
        <Card className="divide-y divide-gray-200">
          {recentActivity.map((activity, index) => (
            <div key={index} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  activity.type === 'earned' ? 'bg-green-100' :
                  activity.type === 'redeemed' ? 'bg-red-100' :
                  'bg-yellow-100'
                }`}>
                  {activity.type === 'earned' ? '↑' :
                   activity.type === 'redeemed' ? '↓' : '🎁'}
                </div>
                <div>
                  <div className="text-sm mb-1">{activity.description}</div>
                  <p className="text-xs text-gray-500">{activity.date}</p>
                </div>
              </div>
              <div className={`font-medium ${
                activity.type === 'earned' || activity.type === 'bonus' 
                  ? 'text-green-600' 
                  : 'text-red-600'
              }`}>
                {activity.points > 0 ? '+' : ''}{activity.points}
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* Membership Tiers */}
      <div className="p-4 pb-8">
        <h2 className="text-lg mb-4">مستويات العضوية</h2>
        <div className="space-y-3">
          {[
            { name: 'برونزي', min: 0, max: 99, icon: '🥉', benefits: ['نقطة لكل 10 ريال'] },
            { name: 'فضي', min: 100, max: 199, icon: '🥈', benefits: ['نقطة لكل 10 ريال', 'خصومات حصرية'] },
            { name: 'ذهبي', min: 200, max: 499, icon: '🥇', benefits: ['نقطة لكل 10 ريال', 'خصومات حصرية', 'مواعيد أولوية'], active: true },
            { name: 'بلاتيني', min: 500, max: null, icon: '💎', benefits: ['نقطة لكل 10 ريال', 'خصومات حصرية', 'مواعيد أولوية', 'خدمات VIP'] }
          ].map((tier, index) => (
            <Card key={index} className={`p-4 ${tier.active ? 'border-2 border-yellow-400 bg-yellow-50' : ''}`}>
              <div className="flex items-center gap-3 mb-3">
                <div className="text-3xl">{tier.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3>{tier.name}</h3>
                    {tier.active && (
                      <Badge className="bg-yellow-400 text-yellow-900 hover:bg-yellow-400">
                        مستواك الحالي
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">
                    {tier.min} - {tier.max || '∞'} نقطة
                  </p>
                </div>
              </div>
              <ul className="space-y-1">
                {tier.benefits.map((benefit, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-center gap-2">
                    <span className="text-green-600">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
