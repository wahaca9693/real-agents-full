#!/bin/bash

# ════════════════════════════════════════════════════════════════════════════
# 🎉 Real Agents - Setup Script (One-Command Installation)
# ════════════════════════════════════════════════════════════════════════════
# 
# هذا السكريبت يقوم بتثبيت وتشغيل المشروع بالكامل
# ./setup.sh
#

set -e

# الألوان
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
WHITE='\033[1;37m'
NC='\033[0m' # No Color

# الطباعة الملونة
print_header() {
    echo -e "\n${PURPLE}═══════════════════════════════════════════════════════════${NC}"
    echo -e "${PURPLE}  $1${NC}"
    echo -e "${PURPLE}═══════════════════════════════════════════════════════════${NC}\n"
}

print_step() {
    echo -e "${CYAN}📦 $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# البداية
clear
echo -e "
${PURPLE}
    ███████╗██╗   ██╗██████╗ ██████╗  ██████╗ ███████╗██╗████████╗███████╗
    ██╔════╝██║   ██║██╔══██╗██╔══██╗██╔═══██╗██╔════╝██║╚══██╔══╝██╔════╝
    ███████╗██║   ██║██████╔╝██████╔╝██║   ██║█████╗  ██║   ██║   █████╗  
    ╚════██║██║   ██║██╔═══╝ ██╔═══╝ ██║   ██║██╔══╝  ██║   ██║   ██╔══╝
    ███████║╚██████╔╝██║     ██║     ╚██████╔╝██║     ██║   ██║   ███████╗
    ╚══════╝ ╚═════╝ ╚═╝     ╚═╝      ╚═════╝ ╚═╝     ╚═╝   ╚═╝   ╚══════╝
${NC}
${CYAN}              نظام فريق العمل الذكي - نظام متكامل${NC}
${YELLOW}              إعداد تلقائي | كل ما تحتاجه في مكان واحد${NC}
"

# التحقق من المتطلبات
print_header "التحقق من المتطلبات"

# التحقق من Python
if command -v python3 &> /dev/null; then
    PYTHON_VERSION=$(python3 --version 2>&1 | cut -d' ' -f2)
    print_success "Python: $PYTHON_VERSION"
else
    print_error "Python 3 غير مثبت!"
    exit 1
fi

# التحقق من Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version 2>&1)
    print_success "Node.js: $NODE_VERSION"
else
    print_error "Node.js غير مثبت!"
    exit 1
fi

# التحقق من npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version 2>&1)
    print_success "npm: $NPM_VERSION"
else
    print_error "npm غير مثبت!"
    exit 1
fi

sleep 1

# ════════════════════════════════════════════════════════════════════════════
# تهيئة Backend
# ════════════════════════════════════════════════════════════════════════════
print_header "تهيئة Backend"

cd backend

# إنشاء بيئة افتراضية
print_step "إنشاء بيئة Python افتراضية..."
if [ ! -d "venv" ]; then
    python3 -m venv venv
    print_success "تم إنشاء البيئة الافتراضية"
else
    print_info "البيئة الافتراضية موجودة مسبقاً"
fi

# تفعيل البيئة
print_step "تفعيل البيئة..."
source venv/bin/activate
print_success "تم التفعيل"

# تثبيت المكتبات
print_step "تثبيت مكتبات Python..."
pip install --upgrade pip > /dev/null 2>&1
pip install -r requirements.txt > /dev/null 2>&1
print_success "تم تثبيت المكتبات"

# إنشاء ملف .env
print_step "إنشاء ملف البيئة..."
if [ ! -f ".env" ]; then
    cp .env.example .env
    print_info "تم إنشاء .env - عدله وأضف مفاتيحك!"
else
    print_info "ملف .env موجود مسبقاً"
fi

cd ..

# ════════════════════════════════════════════════════════════════════════════
# تهيئة Frontend
# ════════════════════════════════════════════════════════════════════════════
print_header "تهيئة Frontend"

cd frontend

# تثبيت المكتبات
print_step "تثبيت مكتبات npm..."
npm install > /dev/null 2>&1
print_success "تم التثبيت"

# إنشاء ملف .env.local
print_step "إنشاء ملف البيئة..."
if [ ! -f ".env.local" ]; then
    if [ -f ".env.example" ]; then
        cp .env.example .env.local
    else
        echo "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_placeholder" > .env.local
        echo "CLERK_SECRET_KEY=sk_test_placeholder" >> .env.local
    fi
    print_info "تم إنشاء .env.local - عدله وأضف مفاتيح Clerk!"
else
    print_info "ملف .env.local موجود مسبقاً"
fi

cd ..

# ════════════════════════════════════════════════════════════════════════════
# إعداد Git
# ════════════════════════════════════════════════════════════════════════════
print_header "إعداد Git"

if [ -d ".git" ]; then
    print_info "المشروع مرتبط بـ Git مسبقاً"
else
    git init
    print_success "تم تهيئة Git"
fi

# ════════════════════════════════════════════════════════════════════════════
# النهائي
# ════════════════════════════════════════════════════════════════════════════
print_header "✅ التثبيت مكتمل!"

echo -e "
${GREEN}═══════════════════════════════════════════════════════════════════════════${NC}
${WHITE}                           🎉 كل شيء جاهز!${NC}
${GREEN}═══════════════════════════════════════════════════════════════════════════${NC}

${CYAN}📁 هيكل المشروع:${NC}
   ├── 📖 README.md           # دليل سريع
   ├── 📖 DEVELOPER_GUIDE.md # دليل المطور
   ├── 🔙 backend/            # الخادم (FastAPI)
   └── 🔚 frontend/           # الواجهة (Next.js)

${CYAN}🚀 لتشغيل المشروع:${NC}

   ① تشغيل Backend:
      ${YELLOW}cd backend${NC}
      ${YELLOW}source venv/bin/activate${NC}
      ${YELLOW}python main.py${NC}
      
      ${GREEN}→ API: http://localhost:8000${NC}
      ${GREEN}→ Docs: http://localhost:8000/docs${NC}

   ② تشغيل Frontend:
      ${YELLOW}cd frontend${NC}
      ${YELLOW}npm run dev${NC}
      
      ${GREEN}→ App: http://localhost:3000${NC}

${CYAN}⚙️  الإعدادات المطلوبة:${NC}
   • Backend:  عدل ${YELLOW}backend/.env${NC} وأضف مفاتيحك
   • Frontend: عدل ${YELLOW}frontend/.env.local${NC} وأضف مفاتيح Clerk

${CYAN}📚 للقراءة:${NC}
   • دليل سريع:     ${YELLOW}cat README.md${NC}
   • دليل المطور:   ${YELLOW}cat DEVELOPER_GUIDE.md${NC}

${GREEN}═══════════════════════════════════════════════════════════════════════════${NC}
"

print_success "المشروع جاهز للتشغيل!"
echo ""