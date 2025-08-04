# راهنمای استقرار (Deployment)

این راهنما نحوه استقرار پروژه بازی دوز با الگوریتم Minimax را توضیح می‌دهد.

## روش‌های استقرار

### 1. GitHub Pages (پیشنهادی)

#### مراحل استقرار:
1. **ایجاد Repository در GitHub**
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/tic-tac-toe-minimax.git
   git push -u origin main
   ```

2. **فعال‌سازی GitHub Pages**
   - به Settings > Pages بروید
   - Source را روی "Deploy from a branch" تنظیم کنید
   - Branch را "main" انتخاب کنید
   - Folder را "/ (root)" انتخاب کنید
   - Save را کلیک کنید

3. **دسترسی به سایت**
   - سایت در آدرس `https://yourusername.github.io/tic-tac-toe-minimax` در دسترس خواهد بود

#### مزایا:
- رایگان
- خودکار با هر push
- SSL رایگان
- CDN جهانی

### 2. Netlify

#### مراحل استقرار:
1. **آپلود مستقیم**
   - به [netlify.com](https://netlify.com) بروید
   - فایل‌های پروژه را drag & drop کنید

2. **اتصال به Git**
   - Repository را به Netlify متصل کنید
   - هر push جدید به صورت خودکار deploy می‌شود

#### مزایا:
- رایگان
- عملکرد بالا
- SSL رایگان
- فرم‌های استاتیک

### 3. Vercel

#### مراحل استقرار:
1. **نصب Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

#### مزایا:
- رایگان
- عملکرد بالا
- Edge Functions
- Analytics

### 4. Firebase Hosting

#### مراحل استقرار:
1. **نصب Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login و Initialize**
   ```bash
   firebase login
   firebase init hosting
   ```

3. **Deploy**
   ```bash
   firebase deploy
   ```

#### مزایا:
- رایگان
- عملکرد بالا
- CDN جهانی
- Analytics

## استقرار محلی

### استفاده از Python
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

### استفاده از Node.js
```bash
# نصب http-server
npm install -g http-server

# اجرا
http-server -p 8000
```

### استفاده از Live Server (VS Code)
1. Extension Live Server را نصب کنید
2. روی `index.html` راست کلیک کنید
3. "Open with Live Server" را انتخاب کنید

## بهینه‌سازی برای Production

### 1. فشرده‌سازی فایل‌ها
```bash
# نصب ابزارهای فشرده‌سازی
npm install -g uglify-js clean-css-cli html-minifier

# فشرده‌سازی JavaScript
uglifyjs script.js -o script.min.js

# فشرده‌سازی CSS
cleancss -o styles.min.css styles.css

# فشرده‌سازی HTML
html-minifier --collapse-whitespace --remove-comments --remove-optional-tags --remove-redundant-attributes --remove-script-type-attributes --remove-tag-whitespace --use-short-doctype --minify-css true --minify-js true index.html -o index.min.html
```

### 2. بهینه‌سازی تصاویر
- از فرمت‌های مدرن (WebP) استفاده کنید
- تصاویر را فشرده کنید
- از lazy loading استفاده کنید

### 3. Caching
```html
<!-- در HTML -->
<meta http-equiv="Cache-Control" content="max-age=31536000">

<!-- در .htaccess (Apache) -->
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
</IfModule>
```

## متغیرهای محیطی

برای تنظیمات مختلف می‌توانید از متغیرهای محیطی استفاده کنید:

```javascript
// در script.js
const API_URL = process.env.API_URL || 'https://api.example.com';
const DEBUG_MODE = process.env.DEBUG_MODE === 'true';
```

## تست استقرار

### چک‌لیست قبل از استقرار:
- [ ] تمام فایل‌ها در repository موجود هستند
- [ ] کد در مرورگرهای مختلف تست شده است
- [ ] عملکرد responsive بررسی شده است
- [ ] localStorage به درستی کار می‌کند
- [ ] انیمیشن‌ها به درستی اجرا می‌شوند

### تست‌های پس از استقرار:
- [ ] سایت در آدرس جدید قابل دسترسی است
- [ ] تمام ویژگی‌ها کار می‌کنند
- [ ] عملکرد در دستگاه‌های مختلف بررسی شده است
- [ ] سرعت بارگذاری قابل قبول است

## رفع مشکلات رایج

### مشکل: فایل‌ها بارگذاری نمی‌شوند
**راه‌حل:**
- مسیر فایل‌ها را بررسی کنید
- از مسیرهای نسبی استفاده کنید
- فایل‌ها را در repository commit کنید

### مشکل: localStorage کار نمی‌کند
**راه‌حل:**
- HTTPS استفاده کنید
- مرورگر را بررسی کنید
- تنظیمات privacy را چک کنید

### مشکل: انیمیشن‌ها کند هستند
**راه‌حل:**
- از CSS transforms استفاده کنید
- GPU acceleration را فعال کنید
- انیمیشن‌ها را بهینه کنید

## منابع مفید

- [GitHub Pages Documentation](https://pages.github.com/)
- [Netlify Documentation](https://docs.netlify.com/)
- [Vercel Documentation](https://vercel.com/docs)
- [Firebase Hosting Documentation](https://firebase.google.com/docs/hosting)
- [Web Performance Best Practices](https://web.dev/performance/) 