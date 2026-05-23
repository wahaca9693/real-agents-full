# 🔐 GitLab Setup Guide - دليل إعداد GitLab

## ⚠️ المشكلة

رمز GitLab (OAuth Token)失效了. 需要一个新的 Personal Access Token.

---

## ✅ الحل: إنشاء رمز جديد

### الخطوة 1: إنشاء Personal Access Token على GitLab

1. افتح: https://gitlab.com/-/profile/personal_access_tokens
2. اضغط **Add new token**
3. الاسم: `real-agents-full`
4. الصلاحيات (Scopes): ✅ `api` ✅ `write_repository`
5. اضغط **Create personal access token**
6. **انسخ الرمز!** (يظهر مرة واحدة فقط

---

## الخطوة 2: تحديث الرمز

### الطريقة 1: تشغيل هذا الأمر
```bash
export GITLAB_TOKEN="glpat-xxxxx-xxxxx-xxxxx"
```

### الطريقة 2: تحديث remote URL
```bash
git remote set-url gitlab "https://oauth2:${GITLAB_TOKEN}@gitlab.com/svbdh/real-agents-full.git"
```

---

## الخطوة 3: رفع المشروع

```bash
cd /workspace/real-agents-full

# إضافة remote
git remote add gitlab "https://oauth2:${GITLAB_TOKEN}@gitlab.com/svbdh/real-agents-full.git"

# رفع
git push gitlab master
```

---

## 📋 أوامر مفيدة

### إنشاء مشروع جديد على GitLab
```bash
curl -X POST "https://gitlab.com/api/v4/projects" \
  --header "PRIVATE-TOKEN: ${GITLAB_TOKEN}" \
  --header "Content-Type: application/json" \
  -d '{"name":"real-agents-full","description":"Real Agents Full Stack","visibility":"public"}'
```

### جلب قائمة المشاريع
```bash
curl -s "https://gitlab.com/api/v4/projects?search=real-agents" \
  --header "PRIVATE-TOKEN: ${GITLAB_TOKEN}"
```

---

## 🌐 الروابط المهمة

| الرابط | الوصف |
|--------|-------|
| https://gitlab.com/-/profile/personal_access_tokens | إنشاء رمز جديد |
| https://gitlab.com/svbdh | ملفك الشخصي |

---

## ❓ الأسئلة الشائعة

**س: لم يظهر لي خيار "Add new token"?**
ج: تأكد أنك مسجل الدخول وأن لديك صلاحيات كافية

**س: كم مرة أحتاج لتحديث الرمز؟**
ج: رمز Personal Access Token لا ينتهي تلقائياً، إلا إذا تم حذفه يدوياً

**س: هل يمكنني استخدام رمز OAuth بدلاً من Personal Access Token?**
ج: نعم، لكن Personal Access Token أسهل في الاستخدام