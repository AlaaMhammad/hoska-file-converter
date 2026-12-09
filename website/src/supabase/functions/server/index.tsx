import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-c93087b9/health", (c) => {
  return c.json({ status: "ok" });
});

// Record visitor
app.post("/make-server-c93087b9/visitor", async (c) => {
  try {
    // الحصول على IP من الطلب
    const clientIP = c.req.header('x-forwarded-for') || c.req.header('x-real-ip') || 'unknown';
    
    // تحديد الدولة من IP
    let country = 'الجزائر'; // القيمة الافتراضية
    
    try {
      // محاولة تحديد الدولة من IP باستخدام API مجاني
      const ipResponse = await fetch(`https://ip-api.com/json/${clientIP}?fields=country,countryCode`);
      if (ipResponse.ok) {
        const ipData = await ipResponse.json();
        
        // ترجمة أسماء الدول إلى العربية
        const countryNames: { [key: string]: string } = {
          'DZ': 'الجزائر',
          'SA': 'السعودية',
          'EG': 'مصر',
          'AE': 'الإمارات',
          'MA': 'المغرب',
          'TN': 'تونس',
          'IQ': 'العراق',
          'JO': 'الأردن',
          'LB': 'لبنان',
          'KW': 'الكويت',
          'QA': 'قطر',
          'BH': 'البحرين',
          'OM': 'عمان',
          'PS': 'فلسطين',
          'SY': 'سوريا',
          'YE': 'اليمن',
          'LY': 'ليبيا',
          'SD': 'السودان',
          'SO': 'الصومال',
          'DJ': 'جيبوتي',
          'MR': 'موريتانيا',
          'KM': 'جزر القمر'
        };
        
        country = countryNames[ipData.countryCode] || ipData.country || 'الجزائر';
        console.log(`Detected country: ${country} from IP: ${clientIP}`);
      }
    } catch (ipError) {
      console.log(`Could not detect country from IP: ${ipError}, using default`);
    }

    const timestamp = new Date().toISOString();
    const today = new Date().toISOString().split('T')[0];
    
    // Store visitor record with timestamp
    const visitorKey = `visitor:${timestamp}:${crypto.randomUUID()}`;
    await kv.set(visitorKey, { country, timestamp });
    
    // Update today's count
    const todayKey = `visitors:today:${today}`;
    const todayData = await kv.get(todayKey);
    const todayCount = todayData ? todayData.count + 1 : 1;
    await kv.set(todayKey, { count: todayCount, date: today });
    
    // Update country statistics
    const countryKey = `country:${country}`;
    const countryData = await kv.get(countryKey);
    const countryCount = countryData ? countryData.count + 1 : 1;
    await kv.set(countryKey, { country, count: countryCount });
    
    console.log(`Visitor recorded: ${country} at ${timestamp}`);
    
    return c.json({ success: true, message: "Visitor recorded", country });
  } catch (error) {
    console.error('Error recording visitor:', error);
    return c.json({ error: `Failed to record visitor: ${error}` }, 500);
  }
});

// Get statistics
app.get("/make-server-c93087b9/statistics", async (c) => {
  try {
    // Get all visitors
    const allVisitors = await kv.getByPrefix("visitor:");
    const totalVisitors = allVisitors.length;
    
    // Get today's count
    const today = new Date().toISOString().split('T')[0];
    const todayKey = `visitors:today:${today}`;
    const todayData = await kv.get(todayKey);
    const todayVisitors = todayData ? todayData.count : 0;
    
    // Get country statistics
    const countries = await kv.getByPrefix("country:");
    const topCountries = countries
      .map(item => ({ country: item.country, visitors: item.count }))
      .sort((a, b) => b.visitors - a.visitors)
      .slice(0, 5);
    
    console.log(`Statistics requested: Total=${totalVisitors}, Today=${todayVisitors}, Countries=${topCountries.length}`);
    
    return c.json({
      totalVisitors,
      todayVisitors,
      topCountries
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    return c.json({ error: `Failed to fetch statistics: ${error}` }, 500);
  }
});

Deno.serve(app.fetch);