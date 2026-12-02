"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function AdminLoginForm() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        setError(data.message || "Invalid login credentials.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while connecting to /api/auth/login.");
      setLoading(false);
    }
  }

  function fillDemoCredentials() {
    setIdentifier("admin@pcpsikar.com");
    setPassword("Admin@123");
    setError("");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f6fc] via-white to-purple-50/70 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white border border-purple-200/80 shadow-[0_24px_70px_-15px_rgba(40,0,99,0.16)]">
        {/* Left Brand Panel */}
        <div className="lg:col-span-5 bg-[#280063] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div
            className="absolute -right-16 -bottom-16 w-56 h-56 rounded-full bg-[#FFCC00]/15 blur-2xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-md">
                <Image
                  src="/images/uploads/pcp_logo.png"
                  alt="PCP Sikar"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="text-base font-extrabold text-white">PCP Sikar</div>
                <div className="text-xs font-semibold text-[#FFCC00]">
                  Prince Career Pioneer
                </div>
              </div>
            </Link>

            <div className="space-y-3 pt-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#FFCC00] text-xs font-bold border border-white/15">
                Admin Dashboard &amp; CMS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                Manage Courses, Results &amp; Enquiries
              </h2>
              <p className="text-sm text-purple-100/85 leading-relaxed">
                Powered by Express.js MVC API routes and XAMPP MySQL (`pcpdb` database &amp; `login` table).
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-8 mt-8 border-t border-white/15 space-y-3">
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 text-xs space-y-1">
              <div className="font-bold text-[#FFCC00]">Default Admin Account</div>
              <div className="text-purple-100">
                Email / Username: <span className="font-semibold text-white">admin@pcpsikar.com</span> or <span className="font-semibold text-white">admin</span>
              </div>
              <div className="text-purple-100">
                Password: <span className="font-semibold text-white">Admin@123</span>
              </div>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-200 hover:text-white transition-colors"
            >
              ← Back to PCP Homepage
            </Link>
          </div>
        </div>

        {/* Right Sign-In Form */}
        <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto space-y-6">
            <div>
              <h1 className="text-2xl font-black text-[#280063]">
                Admin Sign In
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Sign in with your `pcpdb.login` credentials to access the admin console.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm font-medium text-rose-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-identifier"
                  className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5"
                >
                  Email or Username
                </label>
                <input
                  id="admin-identifier"
                  name="identifier"
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="admin@pcpsikar.com or admin"
                  autoComplete="username"
                  className="w-full px-4 py-3 rounded-xl border border-purple-200 bg-slate-50/70 focus:bg-white text-sm text-slate-900 focus:border-[#280063] focus:ring-2 focus:ring-[#280063]/15 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full px-4 py-3 pr-16 rounded-xl border border-purple-200 bg-slate-50/70 focus:bg-white text-sm text-slate-900 focus:border-[#280063] focus:ring-2 focus:ring-[#280063]/15 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-xs font-bold text-[#280063] hover:bg-purple-50 rounded-lg"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={fillDemoCredentials}
                  className="text-xs font-bold text-[#280063] hover:underline"
                >
                  Use default admin credentials
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-5 rounded-xl bg-[#280063] hover:bg-[#360082] text-white font-bold text-sm shadow-md shadow-purple-950/15 transition-all disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign In to Admin Dashboard"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
