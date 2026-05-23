# 📖 دليل المطور الشامل

<div align="center">

## 🎯 نظرة عامة على المشروع

**Real Agents Full Stack** هو نظام متكامل يجمع بين:
- **Backend (FastAPI):** محرك الوكلاء الذكيين مع API
- **Frontend (Next.js):** واجهة مستخدم مع نظام تسجيل دخول

</div>

---

## 📋 الفهرس

1. [هيكل المشروع](#-هيكل-المشروع)
2. [تثبيت المشروع](#-تثبيت-المشروع)
3. [نظام تسجيل الدخول](#-نظام-تسجيل-الدخول-clerk)
4. [الواجهة الخلفية API](#-الواجهة-الخلفية-api)
5. [ربط الواجهة بالخلفية](#-ربط-الواجهة-بالخلفية)
6. [إعدادات Environment](#-إعدادات-environment)

---

## 🏗️ هيكل المشروع

```
real-agents-full/
│
├── 📖 README.md                    # دليل سريع
├── 📖 DEVELOPER_GUIDE.md          # هذا الملف
│
├── 🔙 BACKEND/                     # الخادم (Python/FastAPI)
│   │
│   ├── main.py                     # ⭐ نقطة البداية
│   ├── requirements.txt            # المكتبات المطلوبة
│   ├── .env.example                # نموذج .env
│   │
│   └── app/
│       │
│       ├── agents/                 # 🧠 نظام الوكلاء
│       │   ├── team.py           # تعريف الوكلاء والمهام
│       │   ├── real_agents.py    # محرك الوكلاء
│       │   └── routes.py         # API للفريق
│       │
│       ├── auth/                  # 🔐 نظام المصادقة
│       │   ├── database.py       # قاعدة البيانات
│       │   └── routes.py         # تسجيل/دخول
│       │
│       ├── memory/                # 💾 ذاكرة الوكلاء
│       ├── brain/                 # 🧠 عقل الوكيل
│       ├── vscode/                # 💻 VSCode controller
│       └── powershell/           # ⚡ تنفيذ أوامر
│
└── 🔚 FRONTEND/                   # الواجهة (Next.js/TypeScript)
    │
    ├── package.json              # مكتبات npm
    ├── next.config.ts            # إعدادات Next.js
    ├── tailwind.config.ts        # إعدادات Tailwind
    │
    └── src/
        ├── app/
        │   ├── page.tsx                      # الصفحة الرئيسية
        │   ├── layout.tsx                    # التخطيط العام
        │   ├── globals.css                   # الأنماط
        │   │
        │   ├── (routes)/                    # المسارات
        │   │   ├── sign-in/                 # تسجيل الدخول
        │   │   │   └── [[...sign-in]]/page.tsx
        │   │   └── sign-up/                 # إنشاء حساب
        │   │       └── [[...sign-up]]/page.tsx
        │   │
        │   └── dashboard/                   # لوحة التحكم
        │       ├── page.tsx                 # الصفحة
        │       └── TeamDashboard.tsx        # المكون
        │
        ├── middleware.ts                    # التحقق
        └── .env.local                       # البيئة
```

---

## 💻 التثبيت خطوة بخطوة

### الخطوة 1: استنساخ المشروع
```bash
git clone https://github.com/wahaca9693/real-agents-full.git
cd real-agents-full
```

### الخطوة 2: تشغيل Backend
```bash
cd backend

# إنشاء بيئة افتراضية (اختياري)
python -m venv venv
source venv/bin/activate  # Linux/Mac
# venv\Scripts\activate   # Windows

# تثبيت المكتبات
pip install -r requirements.txt

# نسخ ملف البيئة
cp .env.example .env
# ثم عدل .env وأضف مفاتيحك

# تشغيل الخادم
python main.py
```

✅ **الخادم يعمل على:** `http://localhost:8000`
✅ **API Docs:** `http://localhost:8000/docs`

### الخطوة 3: تشغيل Frontend
```bash
# Terminal جديد
cd frontend

# تثبيت المكتبات
npm install

# نسخ ملف البيئة
cp .env.example .env.local
# ثم عدل .env.local وأضف مفاتيح Clerk

# تشغيل التطبيق
npm run dev
```

✅ **التطبيق يعمل على:** `http://localhost:3000`

---

## 🔐 نظام تسجيل الدخول (Clerk)

### ما هو Clerk؟
Clerk هو خدمة للمصادقة وإدارة المستخدمين توفر:
- ✅ تسجيل دخول آمن
- ✅ إنشاء حسابات
- ✅ تحقق من البريد
- ✅ لوحة تحكم للمستخدمين

### ملفات Clerk الأساسية

```
FRONTEND/
├── src/
│   ├── app/
│   │   ├── layout.tsx                    # Provider Clerk
│   │   │
│   │   ├── (routes)/
│   │   │   ├── sign-in/
│   │   │   │   └── [[...sign-in]]/page.tsx   # صفحة تسجيل الدخول
│   │   │   │
│   │   │   └── sign-up/
│   │   │       └── [[...sign-up]]/page.tsx   # صفحة إنشاء حساب
│   │   │
│   │   └── dashboard/
│   │       └── page.tsx                      # لوحة التحكم (تتطلب تسجيل)
│   │
│   └── middleware.ts                         # التحقق من المستخدم
```

### شرح كل ملف:

#### 1. layout.tsx (Clerk Provider)
```typescript
// src/app/layout.tsx
import { ClerkProvider } from "@clerk/nextjs";

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="ar">
        <body>{children}</body>
      </html>
    </ClerkProvider>
  );
}
```

#### 2. sign-in/page.tsx (صفحة تسجيل الدخول)
```typescript
// src/app/(routes)/sign-in/[[...sign-in]]/page.tsx
"use client";
import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 to-purple-900">
      <SignIn routing="path" path="/sign-in" />
    </div>
  );
}
```

#### 3. sign-up/page.tsx (صفحة إنشاء حساب)
```typescript
// src/app/(routes)/sign-up/[[...sign-up]]/page.tsx
"use client";
import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 to-purple-900">
      <SignUp routing="path" path="/sign-up" />
    </div>
  );
}
```

#### 4. middleware.ts (التحقق)
```typescript
// src/middleware.ts
import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
```

#### 5. dashboard/page.tsx (لوحة التحكم)
```typescript
// src/app/dashboard/page.tsx
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import TeamDashboard from "./TeamDashboard";

export default async function Dashboard() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");  // إذا لم يكن مسجلاً، اذهب لتسجيل الدخول
  }

  return <TeamDashboard />;
}
```

### إعدادات Clerk (.env.local)
```bash
# احصل على هذه المفاتيح من dashboard.clerk.com
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxx
CLERK_SECRET_KEY=sk_test_xxxxxxxxxxxx

# روابط التوجيه
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

### شرح تدفق تسجيل الدخول:

```
1. المستخدم يفتح http://localhost:3000/
   ↓
2. middleware.ts يتحقق من حالة المستخدم
   ↓
3. إذا لم يكن مسجلاً → يذهب لـ /sign-in
   ↓
4. صفحة تسجيل الدخول تظهر (Clerk UI)
   ↓
5. المستخدم يدخل البريد وكلمة المرور
   ↓
6. Clerk يتحقق ويقوم بـ:
   - إنشاء session
   - تخزين البيانات
   - توجيه المستخدم لـ /dashboard
   ↓
7. لوحة التحكم تظهر!
```

---

## 🔙 الواجهة الخلفية (API)

### نقطة البداية - main.py

```python
# backend/main.py
from fastapi import FastAPI

app = FastAPI(title="Real Agents")

@app.get("/")
async def root():
    return {"message": "Real Agents API", "status": "running"}
```

### تشغيل Backend:
```bash
cd backend
python main.py
```

### المسارات المتاحة:

#### 📊 معلومات الفريق
```
GET /                     → معلومات الفريق والوكلاء
GET /team/list            → قائمة الوكلاء
GET /team/stats           → إحصائيات
GET /team/leaderboard     → ترتيب الوكلاء
```

#### 📋 إدارة المهام
```
GET  /team/tasks/list            → قائمة المهام
POST /team/tasks/create          → إنشاء مهمة جديدة
GET  /team/tasks/{id}            → معلومات مهمة
```

#### 🔐 المصادقة (Backend Auth)
```
POST /auth/register    → تسجيل حساب
POST /auth/login       → تسجيل دخول
GET  /auth/me          → معلوماتي
POST /auth/logout      → تسجيل خروج
```

### مثال: استدعاء API من Frontend

```typescript
// في TeamDashboard.tsx

// جلب بيانات الفريق
const response = await fetch("http://localhost:8000/");
const data = await response.json();
console.log(data.agents);  // [{name: "المطور", role: "developer", ...}]

// إنشاء مهمة
const taskResponse = await fetch("http://localhost:8000/team/tasks/create", {
  method: "POST",
  headers: {"Content-Type": "application/json"},
  body: JSON.stringify({
    title: "إنشاء صفحة جديدة",
    description: "صفحة لمنتج جديد",
    task_type: "development",
    priority: 3
  })
});
```

---

## 🔗 ربط الواجهة بالخلفية

### كيف يعمل الربط؟

```
┌─────────────────┐         ┌─────────────────┐
│   FRONTEND      │         │    BACKEND      │
│   (Next.js)     │         │   (FastAPI)     │
│                 │         │                 │
│ TeamDashboard   │ ──HTTP──▶  API Routes    │
│                 │         │                 │
│ 1. fetch() ────▶│         │ 1. /           │
│ 2. POST ───────▶│         │ 2. /team/*     │
│                 │         │                 │
│     ◀───────────│         │     ◀───────────│
│                 │         │                 │
└─────────────────┘         └─────────────────┘
   localhost:3000               localhost:8000
```

### الكود الفعلي:

```typescript
// src/app/dashboard/TeamDashboard.tsx

export default function TeamDashboard() {
  const [agents, setAgents] = useState([]);

  // جلب البيانات عند تحميل الصفحة
  useEffect(() => {
    fetchTeamData();
  }, []);

  const fetchTeamData = async () => {
    try {
      const response = await fetch("http://localhost:8000/");
      const data = await response.json();
      setAgents(data.agents || []);
    } catch (error) {
      console.error("خطأ في جلب البيانات:", error);
    }
  };

  const createTask = async (title: string, description: string) => {
    const response = await fetch("http://localhost:8000/team/tasks/create", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ title, description })
    });
    return response.json();
  };

  // عرض الواجهة...
}
```

---

## ⚙️ إعدادات Environment

### Backend - backend/.env
```bash
# OpenAI API (اختياري للتواصل مع الوكلاء)
OPENAI_API_KEY=sk-xxxxx

# مفتاح سري للتطبيق
SECRET_KEY=your-super-secret-key-here

# قاعدة البيانات
DATABASE_URL=sqlite:///./real_agents.db

# إعدادات البريد (اختياري)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-password
```

### Frontend - frontend/.env.local
```bash
# Clerk API Keys (من dashboard.clerk.com)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx

# روابط التوجيه
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

---

## 🎨 هيكل الواجهة

### الصفحة الرئيسية (page.tsx)
```typescript
// src/app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-6xl font-bold mb-4">🤖 Real Agents</h1>
        <p className="text-2xl mb-8">نظام فريق العمل الذكي</p>
        
        <div className="space-x-4">
          <Link href="/sign-in" className="px-8 py-3 bg-purple-600 rounded-lg">
            تسجيل الدخول
          </Link>
          <Link href="/sign-up" className="px-8 py-3 bg-white/10 rounded-lg">
            إنشاء حساب
          </Link>
        </div>
      </div>
    </div>
  );
}
```

### لوحة التحكم (TeamDashboard.tsx)
- عرض 6 وكلاء بتصميم ملون
- كل وكيل له لون وأيقونة
- عرض حالة الوكيل (متاح/مشغول)
- عرض إحصائيات الذاكرة

---

## 🚀 للنشر

### Backend على Railway/Render:
1. ربط مستودع Git
2. إعداد Environment Variables
3. أمر التثبيت: `pip install -r requirements.txt`
4. أمر التشغيل: `python main.py`

### Frontend على Vercel:
1. ربط مستودع Git
2. Vercel يكتشف Next.js تلقائياً
3. إضافة Environment Variables:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
4. النشر!

---

## ❓ للأسئلة الشائعة

**Q: لماذا Clerk وليس نظام مصادقة خاص؟**
A: Clerk يوفر أمان عالي وسهولة في التكامل مع Next.js

**Q: هل يمكنني استخدام قاعدة بيانات أخرى؟**
A: نعم، Backend يستخدم SQLite افتراضياً ويمكن تغييره لـ PostgreSQL/MySQL

**Q: كيف أضيف وكيل جديد؟**
A: عدل ملف `app/agents/team.py` وأضف تعريف الوكيل الجديد

**Q: هل يمكن تشغيل Backend على بوابة مختلفة؟**
A: نعم، غيّر المنفذ في `main.py` أو استخدم متغير `PORT`

---

## 📞 للدعم

- GitHub Issues: https://github.com/wahaca9693/real-agents-full/issues
- Email: support@realagents.dev

---

<div align="center">

**كل ما تحتاجه موجود هنا! 🚀**

</div>