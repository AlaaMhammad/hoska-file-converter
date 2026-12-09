# معالج ملفات PDF والصور

موقع ويب شامل لمعالجة ملفات PDF والصور باللغة العربية - جميع العمليات تتم محلياً في المتصفح بدون رفع الملفات لأي سيرفر.

**🏢 تطوير:** [Hoska Dev](https://hoskadev.com) - شركة متخصصة في تطوير الحلول البرمجية والتطبيقات الذكية

## المميزات

### 🟠 ضغط ملفات PDF
- ضغط قوي يصل إلى 75-85% من الحجم الأصلي
- 3 مستويات ضغط (عادي، متوسط، قوي)
- معاينة قبل وبعد الضغط

### 🟣 تحويل PDF إلى صور
- استخراج جميع صفحات PDF كصور JPG
- جودة عالية (2x scale)
- تحميل فردي أو ZIP للكل

### 🟢 ضغط الصور
- ضغط متعدد للصور
- تحكم كامل في مستوى الجودة (10%-100%)
- معاينة فورية ونسبة التوفير
- تحميل فردي أو ZIP

### 🔵 تحويل الصور إلى PDF
- رفع صور متعددة
- ضغط الصور قبل التحويل
- ترتيب الصور
- تحويل لملف PDF واحد

## التقنيات المستخدمة

- **React** - المكتبة الأساسية
- **TypeScript** - للكتابة الآمنة
- **Tailwind CSS** - للتنسيق
- **Vite** - أداة البناء
- **shadcn/ui** - مكونات UI
- **pdf-lib** - معالجة PDF
- **pdfjs-dist** - قراءة PDF
- **JSZip** - إنشاء ملفات ZIP

## كيفية استخراج الكود ورفعه

### الطريقة 1: التحميل من Figma Make

1. **في Figma Make:**
   - اضغط على زر "Export" أو "Download"
   - سيتم تحميل ملف ZIP يحتوي على جميع الملفات

2. **فك الضغط:**
   ```bash
   unzip project-name.zip
   cd project-name
   ```

### الطريقة 2: نسخ الملفات يدوياً

إذا لم يتوفر زر التحميل، يمكنك نسخ الملفات التالية:

```
project/
├── public/
├── src/
│   ├── components/
│   │   ├── ui/              # مكونات shadcn
│   │   ├── Header.tsx
│   │   ├── PdfCompressor.tsx
│   │   ├── PdfToImages.tsx
│   │   ├── ImageCompressor.tsx
│   │   └── ImagesToPdf.tsx
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tailwind.config.js
```

## التثبيت والتشغيل المحلي

1. **تثبيت المكتبات:**
   ```bash
   npm install
   # أو
   yarn install
   # أو
   pnpm install
   ```

2. **تشغيل السيرفر المحلي:**
   ```bash
   npm run dev
   # أو
   yarn dev
   ```

3. **افتح المتصفح على:**
   ```
   http://localhost:5173
   ```

## البناء للإنتاج

```bash
npm run build
# أو
yarn build
```

سيتم إنشاء مجلد `dist/` يحتوي على الملفات الجاهزة للرفع.

## رفع الموقع على منصات الاستضافة

### 1️⃣ Vercel (الأسهل - موصى به)

**الطريقة الأولى - من خلال GitHub:**

1. **ارفع الكود على GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/username/repo-name.git
   git push -u origin main
   ```

2. **اذهب إلى [vercel.com](https://vercel.com)**
3. سجل دخول بحساب GitHub
4. اضغط "New Project"
5. اختر المستودع
6. اضغط "Deploy"
7. ✅ تم! الموقع جاهز

**الطريقة الثانية - رفع مباشر:**

```bash
# ثبت Vercel CLI
npm i -g vercel

# ارفع المشروع
vercel

# للإنتاج
vercel --prod
```

**إعدادات Vercel:**
- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`

---

### 2️⃣ Netlify

**الطريقة الأولى - Drag & Drop:**

1. ابني المشروع: `npm run build`
2. اذهب إلى [netlify.com](https://netlify.com)
3. اسحب مجلد `dist/` إلى منطقة الرفع
4. ✅ تم!

**الطريقة الثانية - من GitHub:**

1. ارفع على GitHub (نفس الخطوات أعلاه)
2. في Netlify: "New site from Git"
3. اختر المستودع
4. إعدادات البناء:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Deploy!

**الطريقة الثالثة - Netlify CLI:**

```bash
# ثبت Netlify CLI
npm i -g netlify-cli

# سجل دخول
netlify login

# ابني ثم ارفع
npm run build
netlify deploy --prod --dir=dist
```

---

### 3️⃣ GitHub Pages

1. **أضف هذا لـ `vite.config.ts`:**
   ```typescript
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'

   export default defineConfig({
     plugins: [react()],
     base: '/اسم-المستودع/', // ⚠️ مهم!
   })
   ```

2. **أنشئ ملف `.github/workflows/deploy.yml`:**
   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [ main ]

   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         
         - name: Setup Node
           uses: actions/setup-node@v3
           with:
             node-version: '18'
             
         - name: Install dependencies
           run: npm install
           
         - name: Build
           run: npm run build
           
         - name: Deploy
           uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

3. **في إعدادات المستودع:**
   - Settings → Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages`
   - ✅ احفظ

4. **ارفع الكود:**
   ```bash
   git add .
   git commit -m "Setup GitHub Pages"
   git push
   ```

---

### 4️⃣ Cloudflare Pages

1. **اذهب إلى [pages.cloudflare.com](https://pages.cloudflare.com)**
2. "Create a project"
3. اربط GitHub
4. اختر المستودع
5. إعدادات البناء:
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Build output directory: `dist`
6. "Save and Deploy"

---

### 5️⃣ استضافة خاصة (Shared Hosting / VPS)

1. **ابني المشروع:**
   ```bash
   npm run build
   ```

2. **ارفع محتويات مجلد `dist/` عبر FTP:**
   - استخدم FileZilla أو WinSCP
   - ارفع جميع ملفات `dist/` إلى `public_html/`

3. **تأكد من إعدادات الخادم:**
   - إنشاء ملف `.htaccess` (Apache):
     ```apache
     <IfModule mod_rewrite.c>
       RewriteEngine On
       RewriteBase /
       RewriteRule ^index\.html$ - [L]
       RewriteCond %{REQUEST_FILENAME} !-f
       RewriteCond %{REQUEST_FILENAME} !-d
       RewriteRule . /index.html [L]
     </IfModule>
     ```

   - أو إعدادات Nginx:
     ```nginx
     location / {
       try_files $uri $uri/ /index.html;
     }
     ```

---

## المكتبات المطلوبة

تأكد من وجود هذه المكتبات في `package.json`:

```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "pdf-lib": "^1.17.1",
    "pdfjs-dist": "^3.11.174",
    "jszip": "^3.10.1",
    "lucide-react": "latest",
    "@radix-ui/react-*": "latest"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "vite": "^6.0.3",
    "typescript": "^5.7.3",
    "tailwindcss": "^4.0.0"
  }
}
```

## ملاحظات مهمة

### ⚠️ المكتبات الخارجية
- **PDF.js** يتم تحميلها من CDN عند أول استخدام لميزة "تحويل PDF إلى صور"
- تأكد من وجود اتصال إنترنت عد أول استخدام

### 🔒 الخصوصية والأمان
- ✅ جميع العمليات تتم في المتصفح (Client-side)
- ✅ لا يتم رفع أي ملفات لسيرفر خارجي
- ✅ لا يتم حفظ أي بيانات
- ✅ آمن 100% للاستخدام مع ملفات حساسة

### 📱 التوافق
- ✅ يعمل على جميع المتصفحات الحديثة
- ✅ متجاوب مع الموبايل
- ✅ يدعم RTL للغة العربية

## الدعم الفني

إذا واجهت أي مشاكل:
1. تأكد من تثبيت جميع المكتبات: `npm install`
2. امسح الـ cache: `rm -rf node_modules package-lock.json && npm install`
3. تأكد من استخدام Node.js 18 أو أحدث: `node --version`

## الترخيص

MIT License - استخدم المشروع بحرية!

---

## 🏢 عن الشركة المطورة

### **Hoska Dev - حلول برمجية احترافية**

شركة **Hoska Dev** متخصصة في تطوير الحلول البرمجية والتطبيقات الذكية، نقدم خدمات شاملة في:

- 💻 **تطوير تطبيقات الويب** - حلول ويب حديثة وسريعة
- 📱 **تطوير تطبيقات الموبايل** - iOS و Android
- 🎨 **تصميم واجهات المستخدم** - UI/UX احترافي
- ☁️ **الحلول السحابية** - استضافة وصيانة
- 🔧 **استشارات تقنية** - حلول مخصصة لأعمالك
- 🚀 **حلول الأعمال الرقمية** - تحول رقمي كامل

### 📞 تواصل معنا:

- 🌐 **الموقع:** [https://hoskadev.com](https://hoskadev.com)
- 📧 **البريد:** info@hoskadev.com
- 📱 **الهاتف:** +213 774 393 983
- 🐦 **Twitter:** [@hoskadev](https://twitter.com/hoskadev)
- 💼 **LinkedIn:** [Hoska Dev](https://linkedin.com/company/hoskadev)
- 📘 **Facebook:** [Hoska Dev](https://facebook.com/hoskadev)
- 📷 **Instagram:** [@hoskadev](https://instagram.com/hoskadev)
- 💻 **GitHub:** [hoskadev](https://github.com/hoskadev)

### 🌟 لماذا Hoska Dev؟

- ✅ **خبرة عالية** في أحدث التقنيات
- ✅ **جودة احترافية** في التنفيذ
- ✅ **دعم فني مستمر** بعد التسليم
- ✅ **أسعار تنافسية** تناسب جميع الميزانيات
- ✅ **التزام بالمواعيد** وسرعة التنفيذ

**نحول أفكارك إلى واقع رقمي! 🚀**

---

**صنع بـ ❤️ في الجزائر | جميع الحقوق محفوظة © 2025 Hoska Dev**