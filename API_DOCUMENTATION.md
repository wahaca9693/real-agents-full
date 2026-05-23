# 📡 API Documentation - واجهة برمجة التطبيقات

<div align="center">

**Base URL:** `http://localhost:8000`  
**API Documentation:** `http://localhost:8000/docs`  
**Swagger UI:** `http://localhost:8000/docs`  
**ReDoc:** `http://localhost:8000/redoc`

</div>

---

## 📋 فهرس API

1. [المعلومات العامة](#-المعلومات-العامة)
2. [فريق العمل](#-فريق-العمل-team)
3. [إدارة المهام](#-إدارة-المهام-tasks)
4. [المصادقة](#-المصادقة-auth)
5. [أمثلة](#-أمثلة-ثلة)

---

## 🏠 المعلومات العامة

### GET /
> جلب معلومات الفريق والوكلاء

**Response:**
```json
{
  "name": "Real Agents",
  "tagline": "🤖 وكلاء حقيقيون يفهمون وينفذون",
  "version": "1.0.0",
  "status": "operational",
  "agents": [
    {
      "agent_id": "orchestrator",
      "name": "المدير الأعلى",
      "role": "orchestrator",
      "status": "idle",
      "current_task": null,
      "memory_stats": {
        "short_term_count": 0,
        "long_term_count": 0,
        "patterns_count": 0,
        "total_memories": 0,
        "high_importance_memories": 0
      },
      "inbox_count": 0
    }
    // ... وكلاء آخرين
  ],
  "capabilities": {
    "understands_user": true,
    "asks_clarifications": true,
    "creates_real_files": true,
    "executes_real_commands": true,
    "communicates_between_agents": true,
    "remembers_and_learns": true,
    "integrates_with_vscode": true
  }
}
```

---

## 👥 فريق العمل (Team)

### GET /team/list
> جلب قائمة جميع الوكلاء

**Response:**
```json
{
  "success": true,
  "count": 6,
  "agents": [
    {
      "id": "uuid",
      "name": "المطور",
      "role": "developer",
      "status": "idle",
      "completed_tasks": 0,
      "performance": 100.0
    }
  ]
}
```

---

### GET /team/stats
> جلب إحصائيات الفريق

**Response:**
```json
{
  "success": true,
  "stats": {
    "total_tasks": 0,
    "completed": 0,
    "in_progress": 0,
    "failed": 0,
    "completion_rate": "0%",
    "team_performance": "100.0",
    "agents_count": 6,
    "available_agents": 6
  }
}
```

---

### GET /team/leaderboard
> لوحة المتصدرين - ترتيب الوكلاء حسب الأداء

**Response:**
```json
{
  "success": true,
  "leaderboard": [
    {
      "rank": 1,
      "name": "المطور",
      "role": "developer",
      "performance": 100.0,
      "completed_tasks": 0,
      "icon": "👨‍💻"
    }
  ]
}
```

---

### GET /team/available
> جلب الوكلاء المتاحين حالياً

**Response:**
```json
{
  "success": true,
  "agents": [
    {
      "id": "uuid",
      "name": "المطور",
      "role": "developer",
      "status": "idle"
    }
  ]
}
```

---

### GET /team/role/{role}
> جلب الوكلاء حسب الدور

**المعاملات (Parameters):**
| المعامل | النوع | الوصف |
|---------|-------|-------|
| role | string | نوع الوكيل: orchestrator, developer, designer, researcher, tester, deployer |

**Example:** `GET /team/role/developer`

**Response:**
```json
{
  "success": true,
  "role": "developer",
  "agents": [
    {
      "id": "uuid",
      "name": "المطور",
      "role": "developer",
      "status": "idle"
    }
  ]
}
```

---

## 📋 إدارة المهام (Tasks)

### POST /team/tasks/create
> إنشاء مهمة جديدة وتوزيعها على الوكلاء

**Request Body:**
```json
{
  "title": "إنشاء صفحة تسجيل الدخول",
  "description": "صفحة HTML/CSS لتسجيل الدخول مع تصميم حديث",
  "task_type": "development",
  "priority": 3
}
```

| المعامل | النوع | الوصف | القيم المسموحة |
|---------|-------|-------|----------------|
| title | string | عنوان المهمة | 3-200 حرف |
| description | string | وصف المهمة | 10+ حرف |
| task_type | string | نوع المهمة | development, design, research, deployment, testing, security, documentation, full_stack, complex |
| priority | int | الأولوية | 1-5 |

**Response:**
```json
{
  "id": "uuid",
  "title": "إنشاء صفحة تسجيل الدخول",
  "description": "صفحة HTML/CSS لتسجيل الدخول",
  "type": "development",
  "priority": 3,
  "status": "pending",
  "assigned_agents": ["developer"],
  "result": null
}
```

---

### GET /team/tasks/list
> جلب قائمة جميع المهام

**Response:**
```json
{
  "success": true,
  "count": 1,
  "tasks": [
    {
      "id": "uuid",
      "title": "إنشاء صفحة تسجيل الدخول",
      "description": "...",
      "type": "development",
      "priority": 3,
      "status": "pending",
      "assigned_agents": ["developer"],
      "created_at": "2024-01-01T00:00:00"
    }
  ]
}
```

---

### GET /team/tasks/{id}
> جلب معلومات مهمة محددة

**Response:**
```json
{
  "success": true,
  "task": {
    "id": "uuid",
    "title": "إنشاء صفحة تسجيل الدخول",
    "description": "...",
    "type": "development",
    "priority": 3,
    "status": "pending",
    "assigned_agents": ["developer"],
    "created_at": "2024-01-01T00:00:00"
  }
}
```

---

### GET /team/tasks/status/{status}
> جلب المهام حسب الحالة

| الحالة | الوصف |
|--------|-------|
| pending | بانتظار التنفيذ |
| in_progress | قيد التنفيذ |
| completed | مكتملة |
| failed | فشلت |

**Example:** `GET /team/tasks/status/pending`

**Response:**
```json
{
  "success": true,
  "status": "pending",
  "count": 1,
  "tasks": [...]
}
```

---

## 🔐 المصادقة (Auth)

### POST /auth/register
> تسجيل حساب جديد

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "name": "أحمد محمد"
}
```

**Response:**
```json
{
  "success": true,
  "message": "تم التسجيل بنجاح! يرجى تفعيل البريد الإلكتروني",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "أحمد محمد",
    "email_verified": false
  }
}
```

---

### POST /auth/verify-email
> تفعيل البريد الإلكتروني

**Request Body:**
```json
{
  "email": "user@example.com",
  "code": "123456"
}
```

**Response:**
```json
{
  "success": true,
  "message": "تم تفعيل البريد الإلكتروني بنجاح!"
}
```

---

### POST /auth/login
> تسجيل الدخول

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "تم تسجيل الدخول بنجاح",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "أحمد محمد"
  },
  "access_token": "eyJhbGciOiJIUzI1NiIs..."
}
```

---

### GET /auth/me
> معلومات المستخدم الحالي (يتطلب Token)

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "أحمد محمد",
    "created_at": "2024-01-01T00:00:00"
  }
}
```

---

### POST /auth/logout
> تسجيل الخروج

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:**
```json
{
  "success": true,
  "message": "تم تسجيل الخروج بنجاح"
}
```

---

## 📝 أمثلةثلة

### مثال 1: إنشاء مهمة عبر cURL

```bash
curl -X POST http://localhost:8000/team/tasks/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "إنشاء REST API",
    "description": "إنشاء REST API بسيط لتسجيل المهام",
    "task_type": "development",
    "priority": 5
  }'
```

### مثال 2: تسجيل الدخول عبر cURL

```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "mypassword"
  }'
```

### مثال 3: جلب إحصائيات الفريق عبر JavaScript

```javascript
// جلب الإحصائيات
const response = await fetch('http://localhost:8000/team/stats');
const data = await response.json();
console.log(data.stats);

// النتيجة:
// {
//   total_tasks: 5,
//   completed: 3,
//   in_progress: 1,
//   failed: 1,
//   completion_rate: "60.0%",
//   team_performance: "85.0"
// }
```

### مثال 4: جلب معلومات مستخدم عبر Python

```python
import requests

# تسجيل الدخول
response = requests.post('http://localhost:8000/auth/login', json={
    'email': 'user@example.com',
    'password': 'mypassword'
})

data = response.json()
token = data['access_token']

# جلب معلوماتي
headers = {'Authorization': f'Bearer {token}'}
me = requests.get('http://localhost:8000/auth/me', headers=headers)
print(me.json())
```

---

## 🔗 Routes prefixes

| Prefixed | المسار | الوصف |
|----------|--------|-------|
| /team/* | `/team/list`, `/team/stats`, etc. | فريق العمل والمهام |
| /auth/* | `/auth/register`, `/auth/login`, etc. | المصادقة والتسجيل |

---

## ⚠️ رسائل الخطأ

```json
{
  "detail": "الوكيل غير موجود"
}
// الحالة: 404

{
  "detail": "كلمة المرور غير صحيحة"
}
// الحالة: 401

{
  "detail": "البريد الإلكتروني مستخدم مسبقاً"
}
// الحالة: 400
```

---

## 📌 ملاحظات

1. **CORS:** جميع origins مسموحة في وضع التطوير
2. **Authentication:** بعض المسارات تتطلب Bearer token
3. **Rate Limiting:** لا يوجد حالياً (للتطوير)
4. **Database:** SQLite افتراضياً (يمكن تغييره)