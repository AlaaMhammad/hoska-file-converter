import { Users, Globe, TrendingUp } from 'lucide-react';
import { Card } from './ui/card';
import { useEffect, useState } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface CountryData {
  country: string;
  visitors: number;
  flag: string;
}

interface StatsData {
  totalVisitors: number;
  todayVisitors: number;
  topCountries: CountryData[];
}

// خريطة الأعلام للدول
const countryFlags: { [key: string]: string } = {
  'الجزائر': '🇩🇿',
  'Algeria': '🇩🇿',
  'السعودية': '🇸🇦',
  'Saudi Arabia': '🇸🇦',
  'مصر': '🇪🇬',
  'Egypt': '🇪🇬',
  'الإمارات': '🇦🇪',
  'United Arab Emirates': '🇦🇪',
  'المغرب': '🇲🇦',
  'Morocco': '🇲🇦',
  'تونس': '🇹🇳',
  'Tunisia': '🇹🇳',
  'العراق': '🇮🇶',
  'Iraq': '🇮🇶',
  'الأردن': '🇯🇴',
  'Jordan': '🇯🇴',
  'لبنان': '🇱🇧',
  'Lebanon': '🇱🇧',
  'الكويت': '🇰🇼',
  'Kuwait': '🇰🇼',
  'قطر': '🇶🇦',
  'Qatar': '🇶🇦',
  'البحرين': '🇧🇭',
  'Bahrain': '🇧🇭',
  'عمان': '🇴🇲',
  'Oman': '🇴🇲',
  'فلسطين': '🇵🇸',
  'Palestine': '🇵🇸',
  'سوريا': '🇸🇾',
  'Syria': '🇸🇾',
  'اليمن': '🇾🇪',
  'Yemen': '🇾🇪',
  'ليبيا': '🇱🇾',
  'Libya': '🇱🇾',
  'السودان': '🇸🇩',
  'Sudan': '🇸🇩',
  'الصومال': '🇸🇴',
  'Somalia': '🇸🇴',
  'جيبوتي': '🇩🇯',
  'Djibouti': '🇩🇯',
  'موريتانيا': '🇲🇷',
  'Mauritania': '🇲🇷',
  'جزر القمر': '🇰🇲',
  'Comoros': '🇰🇲'
};

export function Statistics() {
  const [stats, setStats] = useState<StatsData>({
    totalVisitors: 0,
    todayVisitors: 0,
    topCountries: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // تسجيل الزائر عند تحميل الصفحة
    const recordVisitor = async () => {
      try {
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-c93087b9/visitor`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`
            },
            body: JSON.stringify({})
          }
        );

        if (!response.ok) {
          const errorData = await response.json();
          console.error('Error recording visitor:', errorData);
        } else {
          const data = await response.json();
          console.log('Visitor recorded successfully:', data.country);
        }
      } catch (error) {
        console.error('Failed to record visitor:', error);
      }
    };

    // جلب الإحصائيات
    const fetchStatistics = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-c93087b9/statistics`,
          {
            headers: {
              'Authorization': `Bearer ${publicAnonKey}`
            }
          }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch statistics');
        }

        const data = await response.json();
        
        // إضافة الأعلام للدول
        const topCountriesWithFlags = data.topCountries.map((country: { country: string; visitors: number }) => ({
          ...country,
          flag: countryFlags[country.country] || '🌍'
        }));

        setStats({
          totalVisitors: data.totalVisitors,
          todayVisitors: data.todayVisitors,
          topCountries: topCountriesWithFlags
        });
        setError(null);
      } catch (error) {
        console.error('Error fetching statistics:', error);
        setError('فشل في تحميل الإحصائيات');
      } finally {
        setIsLoading(false);
      }
    };

    recordVisitor();
    fetchStatistics();
    
    // تحديث الإحصائيات كل 30 ثانية
    const interval = setInterval(fetchStatistics, 30000);
    
    return () => clearInterval(interval);
  }, []);

  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-48 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-64 mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="mb-4">إحصائيات الموقع</h2>
          <p className="text-gray-600">
            نخدم آلاف المستخدمين حول العالم يومياً
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 text-center bg-white">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="size-7 text-blue-600" />
            </div>
            <div className="text-3xl text-blue-600 mb-2">
              {stats.totalVisitors.toLocaleString('ar-DZ')}
            </div>
            <p className="text-gray-600">إجمالي الزوار</p>
          </Card>

          <Card className="p-6 text-center bg-white">
            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="size-7 text-purple-600" />
            </div>
            <div className="text-3xl text-purple-600 mb-2">
              {stats.todayVisitors.toLocaleString('ar-DZ')}
            </div>
            <p className="text-gray-600">زوار اليوم</p>
          </Card>

          <Card className="p-6 text-center bg-white">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="size-7 text-green-600" />
            </div>
            <div className="text-3xl text-green-600 mb-2">
              {stats.topCountries.length}
            </div>
            <p className="text-gray-600">دول رئيسية</p>
          </Card>
        </div>

        {stats.topCountries.length > 0 && (
          <Card className="p-8 bg-white max-w-3xl mx-auto">
            <h3 className="mb-6 text-center">أعلى 5 دول زيارة</h3>
            <div className="space-y-4">
              {stats.topCountries.map((country, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-2xl">{country.flag}</span>
                    <span className="text-gray-700">{country.country}</span>
                  </div>
                  <div className="flex-1">
                    <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${(country.visitors / stats.topCountries[0].visitors) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-gray-700 min-w-[80px] text-left">
                    {country.visitors.toLocaleString('ar-DZ')} زائر
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}