"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { withBasePath } from "../types/chat";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsLoading(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL;
      if (apiBase) {
        const res = await fetch(`${apiBase}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim(), password, rememberMe }),
        });

        if (!res.ok) {
          const data = (await res.json().catch(() => ({}))) as {
            message?: string;
          };
          setError(data.message || "Invalid email or password.");
          return;
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 500));
      }

      router.push("/");
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 p-3 font-sans text-slate-900 sm:p-6">
      <div className="flex min-h-[540px] w-full max-w-[960px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-900/15 sm:rounded-3xl">
        {/* Left Branding Panel */}
        <div className="relative hidden w-[46%] flex-col justify-between overflow-hidden bg-slate-950 p-8 text-white md:flex">
          <Image
            src={withBasePath("/login-illustration.jpg")}
            alt="Planet X QMS Workspace"
            fill
            className="object-cover opacity-45"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/65 to-slate-950/85" />

          {/* Top-left red corner ribbon */}
          <div
            className="absolute -top-8 -left-8 h-20 w-20 rotate-45 bg-red-600 shadow-md"
            aria-hidden="true"
          />

          {/* Top Brand */}
          <div className="relative z-10 flex items-center gap-3.5 pl-2">
            <Image
              src={withBasePath("/dr-it-logo-transparent.png")}
              alt="Planet X Logo"
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 object-contain"
            />
            <div className="border-l border-white/20 pl-3.5">
              <p className="text-sm font-bold tracking-wider uppercase">
                PLANET <span className="text-red-500">X</span> – QMS
              </p>
              <p className="text-[10px] tracking-widest text-slate-300 uppercase">
                Quality Management System
              </p>
            </div>
          </div>

          {/* Center Headline & Feature Highlights */}
          <div className="relative z-10 my-auto space-y-6 pt-4">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">
                Welcome <span className="text-red-500">Back!</span>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                One Platform. One Quality Record.
                <br />
                One Connected QMS Ecosystem.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-blue-400">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">SOP</p>
                  <p className="text-[10px] text-slate-400">Management</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-emerald-400">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Secure</p>
                  <p className="text-[10px] text-slate-400">Access</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-red-400">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 8V4H8" />
                    <rect width="16" height="12" x="4" y="8" rx="2" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Smart</p>
                  <p className="text-[10px] text-slate-400">AI Assistant</p>
                </div>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-[11px] text-slate-400">
            &copy; {new Date().getFullYear()} Planet X. All rights reserved.
          </p>
        </div>

        {/* Right Form Panel */}
        <div
          className="relative flex flex-1 flex-col justify-center overflow-hidden p-6 sm:p-10"
          style={{
            background:
              "linear-gradient(145deg, #ffffff 45%, #f8fafc 85%, rgba(239, 68, 68, 0.06) 100%)",
          }}
        >
          {/* Under Development Pill */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 sm:top-6 sm:right-6">
            <span className="h-2 w-2 rounded-full bg-red-600" />
            <span className="text-[10px] font-extrabold tracking-wider text-red-600 uppercase">
              Under Development
            </span>
          </div>

          {/* Mobile Logo Header */}
          <div className="mb-6 flex items-center gap-3 md:hidden">
            <Image
              src={withBasePath("/dr-it-logo-transparent.png")}
              alt="Planet X Logo"
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 object-contain"
            />
            <div>
              <p className="text-sm font-bold text-slate-900">
                PLANET <span className="text-red-600">X</span> – QMS
              </p>
              <p className="text-xs text-slate-500">Quality Management System</p>
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Login to your account
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Enter your credentials to access your dashboard
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700"
              >
                Email Address
              </label>
              <div className="relative mt-1.5">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@drit.in"
                  className="block w-full rounded-xl border border-slate-200 bg-slate-100/70 py-2.5 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-500/15 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full rounded-xl border border-slate-200 bg-slate-100/70 py-2.5 pr-11 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-500/15 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                      <line x1="2" x2="22" y1="2" y2="22" />
                    </svg>
                  ) : (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-red-600 focus:ring-red-500"
                />
                Remember me
              </label>

              <Link
                href="/"
                className="text-xs font-medium text-slate-500 transition hover:text-red-600"
              >
                &larr; Back to QMS Chat
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" x2="3" y1="12" y2="12" />
              </svg>
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
