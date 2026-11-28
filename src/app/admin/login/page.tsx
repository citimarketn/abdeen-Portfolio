"use client";
export const dynamic = "force-dynamic";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { LayoutDashboard } from "lucide-react";

function LoginForm() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");
  const retryAfter = searchParams.get("retry_after");

  const handleGoogleSignIn = () => {
    signIn("google", { callbackUrl: "/admin" });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-10" style={{ background: "linear-gradient(135deg,#0f2a5c,#070d1f)" }}>
      <div className="w-full max-w-md bg-white rounded-[32px] p-9 shadow-2xl">
        <div className="w-16 h-16 rounded-3xl mx-auto flex items-center justify-center text-white" style={{ background: "linear-gradient(135deg,#0f2a5c,#0ea5a4)" }}>
          <LayoutDashboard size={30} />
        </div>
        <h1 className="text-3xl font-black text-center mt-5 text-slate-900">لوحة التحكم</h1>
        <p className="text-center text-slate-500 mt-2 font-semibold">سجّل الدخول بحساب Google المعتمد لإدارة البورتفوليو</p>

        {error === "unauthorized" && (
          <div className="mt-5 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 font-semibold text-sm text-center">
            هذا الحساب غير مصرح له بالوصول. الدخول متاح للمالك فقط.
          </div>
        )}

        {error === "rate_limited" && (
          <div className="mt-5 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 font-semibold text-sm text-center">
            <p className="font-bold">تم تجاوز عدد محاولات تسجيل الدخول المسموح بها.</p>
            <p className="mt-1">يرجى الانتظار <span className="font-mono">{retryAfter || "15"}</span> دقيقة قبل المحاولة مرة أخرى.</p>
            <p className="mt-2 text-xs text-amber-600">هذا الإجراء يحمي حسابك من محاولات التخمين العشوائي.</p>
          </div>
        )}

        <button
          onClick={handleGoogleSignIn}
          className="w-full mt-8 py-4 rounded-2xl font-black text-lg shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3"
          style={{
            background: "linear-gradient(135deg, #4285F4, #34A853)",
            color: "white"
          }}
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <span>تسجيل الدخول بحساب Google</span>
        </button>

        <p className="text-center text-xs text-slate-400 mt-5 font-semibold">
          الدخول مسموح فقط لحساب المالك المعتمد (<span className="font-mono" dir="ltr">{process.env.OWNER_EMAIL || "owner@example.com"}</span>)
        </p>
        <Link href="/" className="block text-center mt-3 font-bold text-sm" style={{ color: "#0ea5a4" }}>
          ← العودة إلى الموقع
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center" style={{ background: "linear-gradient(135deg,#0f2a5c,#070d1f)" }}><div className="animate-pulse text-white text-xl">جاري التحميل...</div></div>}>
      <LoginForm />
    </Suspense>
  );
}
