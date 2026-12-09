# 📱 بناء APK - دليل مفصل للمبتدئين

## 📋 المتطلبات (حمّلها أولاً)

### 1. Node.js
- **التحميل:** https://nodejs.org/
- **الإصدار:** 18 أو أحدث
- **التأكد:** `node --version`

### 2. Android Studio
- **التحميل:** https://developer.android.com/studio
- **الحجم:** ~1 GB
- **نظام التشغيل:** Windows, Mac, أو Linux

### 3. JDK (Java Development Kit)
- **التحميل:** https://www.oracle.com/java/technologies/downloads/
- **الإصدار:** 11 أو 17
- **التأكد:** `java --version`

---

## 🚀 الخطوات بالتفصيل

### الخطوة 1️⃣: ثبّت المكتبات الأساسية

```bash
# في مجلد المشروع:
npm install
```

### الخطوة 2️⃣: ثبّت Capacitor

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
```

### الخطوة 3️⃣: أنشئ مشروع Capacitor

```bash
npx cap init
```

**سيسألك عن:**

```
? App name: معالج PDF والصور
? App Package ID: com.pdftools.app
? Web asset directory: dist
```

**اكتب:**
- **App name:** `معالج PDF والصور` (أو أي اسم تريده)
- **Package ID:** `com.pdftools.app` (أو com.yourname.appname)
- **Web directory:** `dist` (مهم! اكتبها بالضبط)

### الخطوة 4️⃣: ابني المشروع

```bash
npm run build
```

**انتظر حتى يكتمل... سيظهر:**
```
✓ built in 10s
```

### الخطوة 5️⃣: أضف منصة الأندرويد

```bash
npx cap add android
```

**سيأخذ دقيقة... ستشوف:**
```
✔ Adding native android project in android
```

### الخطوة 6️⃣: انسخ الملفات

```bash
npx cap sync android
```

### الخطوة 7️⃣: افتح Android Studio

```bash
npx cap open android
```

**سيفتح Android Studio تلقائياً!**

⚠️ **إذا لم يفتح:**
- افتح Android Studio يدوياً
- File → Open
- اختر مجلد `android` داخل مشروعك

---

## 🔨 بناء APK في Android Studio

### المرة الأولى فقط:

**1. انتظر Gradle Sync**
- في الأسفل سيظهر: "Gradle Sync in progress..."
- **انتظر حتى ينتهي** (قد يأخذ 5-10 دقائق أول مرة)

**2. حمّل SDK (إذا طُلب منك)**
- سيظهر: "Install missing components"
- اضغط "Install"
- انتظر التحميل

### بناء APK:

**الطريقة 1: APK للتجربة (Debug)**

1. في القائمة: **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. انتظر... سيظهر: "Build APK(s) - Running..."
3. عند الانتهاء: "APK(s) generated successfully"
4. اضغط **"locate"** لفتح المجلد

**مكان APK:**
```
android/app/build/outputs/apk/debug/app-debug.apk
```

**الطريقة 2: APK للنشر (Release)**

1. **Build** → **Generate Signed Bundle / APK**
2. اختر **APK**
3. اضغط **Next**

**إنشاء Key Store (أول مرة فقط):**

4. اضغط **"Create new..."**
5. املأ البيانات:
   ```
   Key store path: /path/to/my-release-key.jks
   Password: (اختر باسورد قوي واحفظه!)
   Alias: my-key-alias
   Password: (نفس الباسورد)
   Validity (years): 25
   
   Certificate:
   First and Last Name: اسمك
   Organization: اسم شركتك
   City: مدينتك
   State: منطقتك
   Country Code: SA (أو بلدك)
   ```

6. اضغط **OK**

**⚠️ مهم جداً:** احفظ الـ Key Store والباسوردات في مكان آمن!

7. اختر **release** في Build Variant
8. اضغط **Finish**

**مكان APK:**
```
android/app/build/outputs/apk/release/app-release.apk
```

---

## 📲 تثبيت APK على موبايلك

### على الأندرويد:

**1. انقل APK للموبايل:**
- عبر USB
- أو عبر Google Drive / WhatsApp

**2. على الموبايل:**
- افتح ملف APK
- اسمح بـ "Install from unknown sources"
- اضغط **Install**
- ✅ تم!

**⚠️ ملاحظة:** قد يظهر تحذير "Google Play Protect" - اضغط "Install anyway"

---

## 🔧 حل المشاكل الشائعة

### Problem 1: `npx cap open android` لا يعمل

**الحل:**
```bash
# اضبط المسار يدوياً (على Mac):
export CAPACITOR_ANDROID_STUDIO_PATH="/Applications/Android Studio.app"

# على Windows:
set CAPACITOR_ANDROID_STUDIO_PATH="C:\Program Files\Android\Android Studio\bin\studio64.exe"

# ثم جرب مرة أخرى:
npx cap open android
```

### Problem 2: Gradle Sync Failed

**الحل:**
1. في Android Studio: File → Invalidate Caches / Restart
2. انتظر إعادة التشغيل
3. File → Sync Project with Gradle Files

### Problem 3: SDK not found

**الحل:**
1. في Android Studio: Tools → SDK Manager
2. تأكد من تثبيت:
   - Android SDK Platform 33 أو أحدث
   - Android SDK Build-Tools
   - Android SDK Platform-Tools
3. اضغط Apply

### Problem 4: Build Failed - Java version

**الحل:**
```bash
# تأكد من إصدار Java:
java --version

# يجب أن يكون 11 أو 17
# إذا كان غير ذلك، حمّل JDK 17:
# https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html
```

### Problem 5: APK يفتح ثم يتوقف (Crash)

**الحل:**
```bash
# أعد بناء المشروع من الصفر:
npm run build
npx cap sync android
npx cap open android

# ثم ابني APK من جديد
```

---

## 📊 أحجام APK المتوقعة

- **Debug APK:** ~15-25 MB
- **Release APK (غير مضغوط):** ~12-20 MB
- **Release APK (مضغوط):** ~8-15 MB

---

## 🎯 نصائح مهمة

### ✅ افعل:
- احفظ Key Store والباسوردات في مكان آمن
- اختبر APK على أجهزة مختلفة
- استخدم Release APK للنشر
- وقّع APK بشكل صحيح

### ❌ لا تفعل:
- لا تشارك Key Store مع أحد
- لا ترفع Debug APK على Play Store
- لا تنسى الباسوردات (لن تستطيع تحديث التطبيق!)
- لا تستخدم package ID موجود مسبقاً

---

## 🚀 الخطوة التالية: رفع على Play Store

### 1. أنشئ حساب Google Play Developer
- الرابط: https://play.google.com/console
- التكلفة: $25 (مرة واحدة مدى الحياة)

### 2. أنشئ تطبيق جديد
- اضغط "Create app"
- املأ البيانات المطلوبة

### 3. ارفع APK (أو AAB)
- في Production → Releases
- ارفع ملف app-release.apk
- أو الأفضل: AAB (Android App Bundle)

### 4. املأ متطلبات النشر:
- الوصف
- الصور (Screenshots)
- الأيقونة
- سياسة الخصوصية
- الفئة: Productivity

### 5. انشر!

---

## ⏱️ الوقت المتوقع

- **أول مرة:** 1-2 ساعة (بسبب التحميلات)
- **المرات القادمة:** 10-15 دقيقة فقط

---

## ✅ Checklist

قبل البناء، تأكد من:

- [ ] Node.js مثبّت
- [ ] Android Studio مثبّت
- [ ] JDK مثبّت
- [ ] `npm install` نفّذته
- [ ] Capacitor مثبّت
- [ ] `npm run build` اشتغل بنجاح
- [ ] أيقونات التطبيق موجودة في `/public/`
- [ ] manifest.json محدّث بمعلومات صحيحة

---

## 📞 محتاج مساعدة إضافية؟

### الموارد:
- **Capacitor Docs:** https://capacitorjs.com/docs
- **Android Studio Guide:** https://developer.android.com/studio/intro
- **فيديو تعليمي:** ابحث على YouTube عن "Capacitor Android build tutorial"

### الأخطاء الشائعة:
- **Google:** اكتب رسالة الخطأ بالكامل
- **Stack Overflow:** معظم المشاكل لها حلول جاهزة

---

**🎉 بالتوفيق! بعد ساعة واحدة ستكون عندك APK جاهز!**
