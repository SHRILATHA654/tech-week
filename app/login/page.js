
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "../../src/app/context/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [busy, setBusy] = useState(false);

  const { login, signup, googleLogin } = useAuth();
  const router = useRouter();

  async function handleLogin(e) {
    e.preventDefault();
    setMessage("");

    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    setBusy(true);

    try {
      if (isSignup) {
        await signup(email, password);
      } else {
        await login(email, password);
      }

      router.push("/checker-options");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogleLogin() {
    setMessage("");
    setBusy(true);

    try {
      await googleLogin();
      router.push("/checker-options");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center px-6 py-12 text-white">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-cyan-400">
            CyberNova
          </h1>
          <p className="mt-3 text-slate-400">
            Your protection against online scams
          </p>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-center">
            {isSignup ? "Create Account" : "Welcome Back!"}
          </h2>

          <p className="text-center text-slate-400 mt-2 mb-8">
            {isSignup
              ? "Create your CyberNova account"
              : "Login to your CyberNova account"}
          </p>

          <form onSubmit={handleLogin}>
            <div className="mb-5">
              <label className="block mb-2 text-sm font-medium">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <div className="mb-6">
              <label className="block mb-2 text-sm font-medium">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-lg bg-cyan-500 py-3 font-bold text-slate-950 hover:bg-cyan-400 transition disabled:opacity-50"
            >
              {busy
                ? "Please wait..."
                : isSignup
                ? "Create Account"
                : "Login"}
            </button>
          </form>

          <div className="my-5 text-center text-slate-500">
            OR
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={busy}
            className="w-full rounded-lg border border-slate-600 py-3 font-semibold hover:bg-slate-800 transition disabled:opacity-50"
          >
            Continue with Google
          </button>

          {message && (
            <p className="mt-4 text-center text-sm text-red-400 break-words">
              {message}
            </p>
          )}

          <p className="mt-6 text-center text-sm text-slate-400">
            {isSignup
              ? "Already have an account? "
              : "Don't have an account? "}

            <button
              type="button"
              onClick={() => {
                setIsSignup(!isSignup);
                setMessage("");
              }}
              className="text-cyan-400 hover:underline"
            >
              {isSignup ? "Login" : "Create Account"}
            </button>
          </p>

          <div className="mt-6 text-center">
            <Link
              href="/message-checker"
              className="text-sm text-cyan-400 hover:underline"
            >
              Back to Home
            </Link>
          </div>
        </div>

        <p className="text-center text-slate-500 text-sm mt-6">
          © 2026 CyberNova. Stay Safe Online.
        </p>
      </div>
    </main>
  );
}
