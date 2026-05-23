#!/bin/bash

# ════════════════════════════════════════════════════════════════════════════
# 🚀 Real Agents - Quick Start Script
# ════════════════════════════════════════════════════════════════════════════
# 
# تشغيل المشروع: ./run.sh
#

set -e

CYAN='\033[0;36m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${CYAN}🚀 بدء Real Agents...${NC}\n"

# التحقق من.Argument
if [ "$1" = "backend" ]; then
    echo -e "${YELLOW}🔙 تشغيل Backend...${NC}"
    cd backend
    source venv/bin/activate 2>/dev/null || true
    python main.py

elif [ "$1" = "frontend" ]; then
    echo -e "${YELLOW}🔚 تشغيل Frontend...${NC}"
    cd frontend
    npm run dev

else
    echo -e "${YELLOW}🔙🔚 تشغيل Backend و Frontend معاً...${NC}\n"
    
    # Backend في background
    echo -e "${GREEN}1️⃣ Backend يبدأ على http://localhost:8000${NC}"
    cd backend
    source venv/bin/activate 2>/dev/null || true
    python main.py > /tmp/backend.log 2>&1 &
    BACKEND_PID=$!
    
    # انتظار
    sleep 2
    
    # Frontend في background
    echo -e "${GREEN}2️⃣ Frontend يبدأ على http://localhost:3000${NC}"
    cd ../frontend
    npm run dev > /tmp/frontend.log 2>&1 &
    FRONTEND_PID=$!
    
    echo -e "\n${GREEN}═══════════════════════════════════════════════════════════════${NC}"
    echo -e "${GREEN}✅ كل شيء يعمل الآن!${NC}"
    echo -e "${GREEN}═══════════════════════════════════════════════════════════════${NC}"
    echo -e "\n🌐 ${CYAN}Backend API:${NC}  http://localhost:8000"
    echo -e "📚 ${CYAN}API Docs:${NC}   http://localhost:8000/docs"
    echo -e "🌐 ${CYAN}Frontend:${NC}   http://localhost:3000"
    echo -e "\n${YELLOW}للإيقاف: kill $BACKEND_PID $FRONTEND_PID${NC}"
    echo -e "${YELLOW}للعرض: tail -f /tmp/backend.log أو /tmp/frontend.log${NC}\n"
    
    # انتظار
    wait
fi