# راهنمای راه‌اندازی Git

این راهنما نحوه راه‌اندازی و استفاده از Git برای پروژه بازی دوز با الگوریتم Minimax را توضیح می‌دهد.

## مراحل اولیه

### 1. نصب Git
اگر Git نصب نیست، از [git-scm.com](https://git-scm.com) دانلود و نصب کنید.

### 2. تنظیم Git
```bash
# تنظیم نام کاربری
git config --global user.name "Your Name"

# تنظیم ایمیل
git config --global user.email "your.email@example.com"

# تنظیم editor پیش‌فرض (اختیاری)
git config --global core.editor "code --wait"
```

### 3. ایجاد Repository محلی
```bash
# رفتن به پوشه پروژه
cd path/to/tic-tac-toe-minimax

# راه‌اندازی Git
git init

# اضافه کردن تمام فایل‌ها
git add .

# کامیت اولیه
git commit -m "feat: initial commit - Tic-Tac-Toe with Minimax algorithm"
```

## ساختار فایل‌ها

پروژه شامل فایل‌های زیر است:

```
tic-tac-toe-minimax/
├── index.html              # صفحه اصلی بازی
├── styles.css              # استایل‌های CSS
├── script.js               # منطق بازی و الگوریتم Minimax
├── package.json            # اطلاعات پروژه
├── README.md               # مستندات اصلی
├── LICENSE                 # لایسنس MIT
├── CONTRIBUTING.md         # راهنمای مشارکت
├── CHANGELOG.md            # تاریخچه تغییرات
├── DEPLOYMENT.md           # راهنمای استقرار
├── ISSUE_TEMPLATE.md       # قالب گزارش باگ
├── PULL_REQUEST_TEMPLATE.md # قالب Pull Request
├── GIT_SETUP.md            # این فایل
└── .gitignore              # فایل‌های نادیده گرفته شده
```

## دستورات Git مفید

### مشاهده وضعیت
```bash
# مشاهده وضعیت فایل‌ها
git status

# مشاهده تاریخچه کامیت‌ها
git log --oneline

# مشاهده تفاوت‌ها
git diff
```

### کار با شاخه‌ها
```bash
# ایجاد شاخه جدید
git checkout -b feature/new-feature

# تغییر شاخه
git checkout main

# مشاهده شاخه‌ها
git branch

# حذف شاخه
git branch -d feature/old-feature
```

### کامیت‌ها
```bash
# اضافه کردن فایل‌ها
git add filename
git add .  # تمام فایل‌ها

# کامیت
git commit -m "feat: add new feature"

# کامیت سریع (فقط فایل‌های tracked)
git commit -am "fix: bug fix"
```

### کار با Remote
```bash
# اضافه کردن remote
git remote add origin https://github.com/yourusername/tic-tac-toe-minimax.git

# مشاهده remote ها
git remote -v

# Push کردن
git push origin main

# Pull کردن
git pull origin main

# Clone کردن
git clone https://github.com/yourusername/tic-tac-toe-minimax.git
```

## قوانین کامیت

### Prefix های استاندارد
- `feat:` - ویژگی جدید
- `fix:` - رفع باگ
- `docs:` - تغییرات مستندات
- `style:` - تغییرات ظاهری
- `refactor:` - بازنویسی کد
- `test:` - اضافه کردن تست
- `chore:` - کارهای نگهداری

### مثال‌های کامیت
```bash
git commit -m "feat: add difficulty levels to game"
git commit -m "fix: resolve localStorage issue on mobile"
git commit -m "docs: update README with new features"
git commit -m "style: improve button hover effects"
git commit -m "refactor: optimize minimax algorithm"
```

## Workflow پیشنهادی

### 1. توسعه ویژگی جدید
```bash
# ایجاد شاخه جدید
git checkout -b feature/new-feature

# توسعه و تست
# ...

# اضافه کردن تغییرات
git add .
git commit -m "feat: implement new feature"

# Push کردن شاخه
git push origin feature/new-feature

# ایجاد Pull Request در GitHub
```

### 2. رفع باگ
```bash
# ایجاد شاخه جدید
git checkout -b fix/bug-description

# رفع باگ
# ...

# تست
# ...

# کامیت
git add .
git commit -m "fix: resolve specific bug description"

# Push و Pull Request
git push origin fix/bug-description
```

### 3. انتشار نسخه جدید
```bash
# اطمینان از تمیز بودن main
git checkout main
git pull origin main

# ایجاد tag
git tag -a v1.1.0 -m "Release version 1.1.0"

# Push کردن tag
git push origin v1.1.0
```

## تنظیمات پیشرفته

### Git Hooks
```bash
# ایجاد pre-commit hook
cat > .git/hooks/pre-commit << 'EOF'
#!/bin/sh
# تست‌های قبل از کامیت
echo "Running pre-commit checks..."
# اضافه کردن تست‌های مورد نیاز
EOF

chmod +x .git/hooks/pre-commit
```

### Git Aliases
```bash
# تنظیم alias های مفید
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
```

### .gitignore سفارشی
```bash
# اضافه کردن فایل‌های خاص پروژه
echo "*.log" >> .gitignore
echo "node_modules/" >> .gitignore
echo ".env" >> .gitignore
```

## رفع مشکلات رایج

### مشکل: فایل‌های حذف شده در Git
```bash
# حذف فایل از Git
git rm filename

# حذف فایل از staging
git reset HEAD filename
```

### مشکل: تغییر شاخه با فایل‌های تغییر یافته
```bash
# ذخیره تغییرات موقت
git stash

# تغییر شاخه
git checkout other-branch

# بازگرداندن تغییرات
git stash pop
```

### مشکل: کامیت اشتباه
```bash
# تغییر آخرین کامیت
git commit --amend -m "New commit message"

# بازگشت به کامیت قبلی
git reset --soft HEAD~1
```

### مشکل: Merge Conflict
```bash
# حل conflict
# ویرایش فایل‌های conflict
git add .
git commit -m "resolve merge conflicts"
```

## منابع مفید

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Git Flow](https://nvie.com/posts/a-successful-git-branching-model/)

## نکات مهم

1. **همیشه قبل از push کردن تست کنید**
2. **از پیام‌های کامیت واضح استفاده کنید**
3. **شاخه‌های جداگانه برای ویژگی‌های مختلف ایجاد کنید**
4. **قبل از merge کردن، code review انجام دهید**
5. **از .gitignore برای فایل‌های غیرضروری استفاده کنید**
6. **تاریخچه کامیت‌ها را تمیز نگه دارید**

---

**نکته**: این راهنما برای شروع کار با Git کافی است. برای اطلاعات بیشتر به مستندات رسمی Git مراجعه کنید. 