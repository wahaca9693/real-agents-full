import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-6xl font-bold mb-4">🤖 Real Agents</h1>
        <p className="text-2xl mb-8 text-purple-200">AI Agent Team Platform</p>
        <div className="space-x-4">
          <Link 
            href="/sign-in"
            className="px-8 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition inline-block"
          >
            تسجيل الدخول
          </Link>
          <Link 
            href="/sign-up"
            className="px-8 py-3 bg-white/10 hover:bg-white/20 rounded-lg font-semibold transition inline-block"
          >
            إنشاء حساب
          </Link>
        </div>
      </div>
    </div>
  );
}
