# 🤖 Real Agents - نظام فريق العمل الذكي

<div align="center">

![Python](https://img.shields.io/badge/Python-3.11+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-green.svg)
![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)
![Clerk](https://img.shields.io/badge/Clerk-Auth-purple.svg)

**نظام متكامل لفريق عمل من الوكلاء الذكيين يعملون معاً لتنفيذ المهام**

[🚀 ابدأ الآن](#-التثبيت-والتشغيل) • [📚 التوثيق](#-هيكل-المشروع) • [🔧 API](#-api) • [👥 الفريق](#-فريق-العمل)

</div>

---

## 🎯 نظرة عامة

**Real Agents** هو نظام متكامل يجمع بين:
- 🔙 **Backend** - FastAPI مع فريق من الوكلاء الذكيين
- 🔚 **Frontend** - Next.js مع نظام تسجيل دخول Clerk
- 🔗 **Integration** - ربط كامل بين الواجهة والخلفية

---

## 🚀 التثبيت والتشغيل

### المتطلبات
- Python 3.11+
- Node.js 18+
- npm أو yarn

### الخطوة 1: تشغيل Backend
```bash
# الدخول لمجلد Backend
cd backend

# تثبيت المكتبات
pip install -r requirements.txt

# تشغيل الخادم
python main.py
```
**الخادم يعمل على:** `http://localhost:8000`
**API Documentation:** `http://localhost:8000/docs`

### الخطوة 2: تشغيل Frontend
```bash
# فتح Terminal جديد
cd frontend

# تثبيت المكتبات
npm install

# تشغيل التطبيق
npm run dev
```
**التطبيق يعمل على:** `http://localhost:3000`

---

## 📁 هيكل المشروع

```
real-agents-full/
├── 📖 README.md                 # هذا الملف
├── 📋 LICENSE                   # الرخصة
│
├── 🔙 BACKEND (الخادم)
│   └── backend/
│       ├── main.py              # نقطة البداية - FastAPI App
│       ├── requirements.txt     # مكتبات Python
│       ├── .env.example         # ملف البيئة كمثال
│       │
│       └── app/
│           ├── agents/         # 🧠 نظام الوكلاء
│           │   ├── team.py      # تعريفات الوكلاء والمهام
│           │   ├── real_agents.py  # محرك الوكلاء
│           │   └── routes.py    # مسارات API للفريق
│           │
│           ├── auth/            # 🔐 نظام المصادقة
│           │   ├── database.py  # قاعدة البيانات
│           │   └── routes.py    # مسارات التسجيل/الدخول
│           │
│           ├── memory/          # 💾 نظام الذاكرة
│           ├── brain/          # 🧠 الدماغ
│           ├── vscode/         # 💻 التحكم بـ VSCode
│           ├── powershell/     # ⚡ تنفيذ الأوامر
│           │
│           └── frontend/       # واجهة الويب القديمة
│
└── 🔚 FRONTEND (الواجهة)
    └── frontend/
        ├── src/
        │   ├── app/
        │   │   ├── page.tsx              # الصفحة الرئيسية
        │   │   ├── layout.tsx             # تخطيط التطبيق
        │   │   ├── globals.css           # الأنماط العامة
        │   │   │
        │   │   ├── (routes)/              # 📍 المسارات
        │   │   │   ├── sign-in/          # تسجيل الدخول
        │   │   │   │   └── [[...sign-in]]/page.tsx
        │   │   │   └── sign-up/          # إنشاء حساب
        │   │   │       └── [[...sign-up]]/page.tsx
        │   │   │
        │   │   └── dashboard/           # 📊 لوحة التحكم
        │   │       ├── page.tsx          # صفحة الداشبورد
        │   │       └── TeamDashboard.tsx # مكون الفريق
        │   │
        │   └── middleware.ts            # التحقق من تسجيل الدخول
        │
        ├── .env.local                   # متغيرات البيئة
        ├── next.config.ts               # إعدادات Next.js
        ├── package.json                 # مكتبات npm
        ├── tailwind.config.ts          # إعدادات Tailwind
        └── tsconfig.json                # إعدادات TypeScript
```

---

## 👥 فريق العمل

| الوكيل | الاسم | الدور | الوصف |
|--------|-------|-------|-------|
| 👑 | المدير الأعلى | Orchestrator | ينسق جميع الوكلاء ويتحكم في سير العمل |
| 👨‍💻 | المطور | Developer | يكتب ويطور الكود |
| 🎨 | المصمم | Designer | يصمم واجهات المستخدم |
| 🔍 | الباحث | Researcher | يبحث ويحلل المعلومات |
| 🧪 | الفاحص | Tester | يختبر الكود ويبحث عن الأخطاء |
| 🚀 | الناشر | Deployer | ينشر التطبيقات ويدير الخوادم |

---

## 🔧 API Documentation

### معلومات الفريق
```
GET /              - معلومات الفريق والوكلاء
GET /team/list     - قائمة جميع الوكلاء
GET /team/stats    - إحصائيات الفريق
```

### إنشاء المهام
```
POST /team/tasks/create
{
  "title": "عنوان المهمة",
  "description": "وصف المهمة",
  "task_type": "development",
  "priority": 3
}
```

### المصادقة
```
POST /auth/register     - تسجيل حساب جديد
POST /auth/login        - تسجيل الدخول
GET  /auth/me           - معلومات المستخدم الحالي
POST /auth/logout        - تسجيل الخروج
```

---

## 🔐 نظام تسجيل الدخول

### Clerk Authentication
- ✅ تسجيل دخول بـ Email/Password
- ✅ إنشاء حساب جديد
- ✅ تحقق من البريد الإلكتروني
- ✅ استعادة كلمة المرور

### ملفات التسجيل:
```
frontend/src/app/(routes)/sign-in/[[...sign-in]]/page.tsx    # صفحة تسجيل الدخول
frontend/src/app/(routes)/sign-up/[[...sign-up]]/page.tsx    # صفحة إنشاء حساب
frontend/src/app/dashboard/page.tsx                           # لوحة التحكم (تتطلب تسجيل)
frontend/src/middleware.ts                                   # التحقق من حالة المستخدم
```

---

## ⚙️ الإعدادات

### متغيرات البيئة - Backend
```bash
# backend/.env
OPENAI_API_KEY=your-api-key
SECRET_KEY=your-secret-key
DATABASE_URL=sqlite:///./real_agents.db
```

### متغيرات البيئة - Frontend
```bash
# frontend/.env.local
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

---

## 🔌 ربط الواجهة بالخلفية

### في لوحة التحكم (TeamDashboard)
```typescript
// frontend/src/app/dashboard/TeamDashboard.tsx
const fetchTeamData = async () => {
  const response = await fetch("http://localhost:8000/");
  const data = await response.json();
  setAgents(data.agents || []);
};
```

### إنشاء مهمة
```typescript
const handleCreateTask = async (title: string, description: string) => {
  await fetch("http://localhost:8000/team/tasks/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description, task_type: "development" })
  });
};
```

---

## 🎨 الواجهة الأمامية

### الصفحة الرئيسية
- عرض صفحة هبوط مع أزرار تسجيل الدخول والتسجيل
- تصميم عصري بـ Tailwind CSS

### لوحة التحكم
- عرض جميع الوكلاء بتصميم ملون
- إنشاء مهام جديدة
- إحصائيات الفريق

---

## 📦 التوزيع

### على Vercel (Frontend)
```bash
cd frontend
vercel
```

### على Railway/Render (Backend)
```bash
cd backend
# اتبع إعدادات المنصة
```

---

## 🛠️ للتطوير

```bash
# Backend
cd backend
pip install -r requirements.txt
python main.py

# Frontend
cd frontend
npm install
npm run dev
```

---

## 📄 الرخصة

MIT License - مفتوح المصدر للاستخدام الشخصي والتجاري

---

<div align="center">

**صنع بـ ❤️ بواسطة Real Agents Team**

</div>