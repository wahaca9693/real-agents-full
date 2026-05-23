"use client";

import { useState, useEffect } from "react";

interface Agent {
  agent_id: string;
  name: string;
  role: string;
  status: string;
  current_task: string | null;
  memory_stats: {
    short_term_count: number;
    long_term_count: number;
    patterns_count: number;
    total_memories: number;
    high_importance_memories: number;
  };
  inbox_count: number;
}

interface TeamStats {
  total_tasks: number;
  completed: number;
  in_progress: number;
  failed: number;
  completion_rate: string;
  team_performance: string;
  agents_count: number;
  available_agents: number;
}

const agentIcons: Record<string, string> = {
  orchestrator: "👑",
  developer: "👨‍💻",
  designer: "🎨",
  researcher: "🔍",
  tester: "🧪",
  deployer: "🚀",
};

const agentColors: Record<string, string> = {
  orchestrator: "from-yellow-500 to-orange-500",
  developer: "from-blue-500 to-cyan-500",
  designer: "from-pink-500 to-rose-500",
  researcher: "from-purple-500 to-violet-500",
  tester: "from-green-500 to-emerald-500",
  deployer: "from-indigo-500 to-blue-500",
};

export default function TeamDashboard() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [stats, setStats] = useState<TeamStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [creatingTask, setCreatingTask] = useState(false);
  const [activeTab, setActiveTab] = useState<"team" | "tasks" | "create">("team");

  useEffect(() => {
    fetchTeamData();
  }, []);

  const fetchTeamData = async () => {
    try {
      const response = await fetch("http://localhost:8000/");
      const data = await response.json();
      setAgents(data.agents || []);
    } catch (error) {
      console.error("Failed to fetch team data:", error);
    }
    setLoading(false);
  };

  const fetchStats = async () => {
    try {
      const response = await fetch("http://localhost:8000/team/stats");
      const data = await response.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreatingTask(true);

    try {
      const response = await fetch("http://localhost:8000/team/tasks/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: taskTitle,
          description: taskDescription,
          task_type: "development",
          priority: 3
        })
      });

      const data = await response.json();
      if (data.id) {
        setMessage(`✅ تم إنشاء المهمة: ${taskTitle}`);
        setTaskTitle("");
        setTaskDescription("");
        fetchTeamData();
      }
    } catch (error) {
      setMessage("❌ فشل في إنشاء المهمة");
    }

    setCreatingTask(false);
    setTimeout(() => setMessage(""), 3000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "idle": return "bg-green-500";
      case "working": return "bg-yellow-500";
      case "waiting": return "bg-blue-500";
      default: return "bg-gray-500";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-white text-2xl">جاري تحميل الفريق...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">🤖 لوحة تحكم فريق العمل</h1>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">النظام يعمل</span>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="border-b border-slate-700 px-6">
        <div className="flex gap-4">
          {[
            { id: "team", label: "👥 الفريق", icon: "team" },
            { id: "tasks", label: "📋 المهام", icon: "tasks" },
            { id: "create", label: "➕ إنشاء مهمة", icon: "create" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-3 border-b-2 transition ${
                activeTab === tab.id
                  ? "border-purple-500 text-purple-400"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="p-6">
        {/* Team Tab */}
        {activeTab === "team" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {agents.map((agent) => (
                <div
                  key={agent.agent_id}
                  className={`bg-gradient-to-br ${agentColors[agent.role] || "from-gray-600 to-gray-700"} rounded-xl p-6 shadow-lg`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{agentIcons[agent.role] || "🤖"}</div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${agent.status === "idle" ? "bg-green-500/20 text-green-300" : "bg-yellow-500/20 text-yellow-300"}`}>
                      {agent.status === "idle" ? "متاح" : "مشغول"}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-1">{agent.name}</h3>
                  <p className="text-sm opacity-80 mb-4 capitalize">{agent.role}</p>
                  
                  {agent.current_task && (
                    <div className="bg-black/20 rounded-lg p-3 mb-4">
                      <p className="text-xs opacity-70">المهمة الحالية:</p>
                      <p className="text-sm truncate">{agent.current_task}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-black/20 rounded p-2">
                      <p className="opacity-70">الذاكرة القصيرة</p>
                      <p className="font-bold">{agent.memory_stats.short_term_count}</p>
                    </div>
                    <div className="bg-black/20 rounded p-2">
                      <p className="opacity-70">الذاكرة طويلة</p>
                      <p className="font-bold">{agent.memory_stats.long_term_count}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-800 rounded-xl p-6">
              <h2 className="text-xl font-bold mb-4">📊 قدرات الفريق</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-slate-700 rounded-lg p-4 text-center">
                  <div className="text-3xl mb-2">🧠</div>
                  <p className="text-slate-400 text-sm">فهم المستخدم</p>
                </div>
                <div className="bg-slate-700 rounded-lg p-4 text-center">
                  <div className="text-3xl mb-2">💬</div>
                  <p className="text-slate-400 text-sm">التواصل بين الوكلاء</p>
                </div>
                <div className="bg-slate-700 rounded-lg p-4 text-center">
                  <div className="text-3xl mb-2">📁</div>
                  <p className="text-slate-400 text-sm">إنشاء ملفات حقيقية</p>
                </div>
                <div className="bg-slate-700 rounded-lg p-4 text-center">
                  <div className="text-3xl mb-2">⚡</div>
                  <p className="text-slate-400 text-sm">تنفيذ أوامر حقيقية</p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Tasks Tab */}
        {activeTab === "tasks" && (
          <div className="bg-slate-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📋 المهام النشطة</h2>
            <p className="text-slate-400">
              لا توجد مهام نشطة حالياً. أنشئ مهمة جديدة من التبويب "إنشاء مهمة".
            </p>
          </div>
        )}

        {/* Create Task Tab */}
        {activeTab === "create" && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-slate-800 rounded-xl p-6">
              <h2 className="text-xl font-bold mb-6">➕ إنشاء مهمة جديدة</h2>
              
              {message && (
                <div className="mb-6 p-4 bg-slate-700 rounded-lg text-center">
                  {message}
                </div>
              )}

              <form onSubmit={handleCreateTask} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">عنوان المهمة</label>
                  <input
                    type="text"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="مثال: إنشاء صفحة تسجيل الدخول"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">وصف المهمة</label>
                  <textarea
                    value={taskDescription}
                    onChange={(e) => setTaskDescription(e.target.value)}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="اشرح بالتفصيل ما تحتاجه..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={creatingTask}
                  className="w-full py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition disabled:opacity-50"
                >
                  {creatingTask ? "جاري الإنشاء..." : "إنشاء المهمة"}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}