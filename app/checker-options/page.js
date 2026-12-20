
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../../src/app/context/AuthContext";
import ProtectedRoute from "../../src/app/components/ProtectedRoute";

export default function CheckerOptions() {
  const { logout, user } = useAuth();
  const router = useRouter();

  async function handleLogout() {
    try {
      await logout();
      router.replace("/login");
    } catch (error) {
      alert("Logout failed. Please try again.");
    }
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-slate-950 flex items-center justify-center px-6 py-12 text-white">
        <div className="w-full max-w-3xl">

          <div className="flex justify-between items-center mb-8">
            <p className="text-sm text-slate-400">
              {user?.email}
            </p>

            <button
              onClick={handleLogout}
              className="rounded-lg border border-red-500 px-4 py-2 text-red-400 hover:bg-red-500 hover:text-white transition"
            >
              Logout
            </button>
          </div>

          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-cyan-400">
              CyberNova
            </h1>

            <p className="mt-3 text-slate-400">
              Your protection against online scams
            </p>

            <h2 className="text-2xl font-bold mt-10">
              Choose Your Checker
            </h2>

            <p className="text-slate-400 mt-2">
              What would you like to check today?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Message Checker */}
            <Link
              href="/message-checker"
              className="rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center hover:border-cyan-400 hover:bg-slate-800 transition"
            >
              <div className="text-5xl mb-5">💬</div>

              <h3 className="text-2xl font-bold text-cyan-400">
                Message Checker
              </h3>

              <p className="text-slate-400 mt-4">
                Check SMS, WhatsApp messages and emails
                for suspicious words and scam signs.
              </p>

              <div className="mt-6 rounded-lg bg-cyan-500 py-3 font-bold text-slate-950">
                Check Message
              </div>
            </Link>

            {/* URL Checker */}
            <Link
              href="/url-checker"
              className="rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center hover:border-cyan-400 hover:bg-slate-800 transition"
            >
              <div className="text-5xl mb-5">🔗</div>

              <h3 className="text-2xl font-bold text-cyan-400">
                URL Checker
              </h3>

              <p className="text-slate-400 mt-4">
                Check website links for suspicious
                URLs and possible phishing signs.
              </p>

              <div className="mt-6 rounded-lg bg-cyan-500 py-3 font-bold text-slate-950">
                Check URL
              </div>
            </Link>

            {/* IP Address Checker */}
            <Link
              href="/ip-checker"
              className="rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center hover:border-cyan-400 hover:bg-slate-800 transition"
            >
              <div className="text-5xl mb-5">🌐</div>

              <h3 className="text-2xl font-bold text-cyan-400">
                IP Address Checker
              </h3>

              <p className="text-slate-400 mt-4">
                Find approximate location and network
                information using an IP address.
              </p>

              <div className="mt-6 rounded-lg bg-cyan-500 py-3 font-bold text-slate-950">
                Check IP Address
              </div>
            </Link>

            {/* History */}
            <Link
              href="/history"
              className="rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center hover:border-cyan-400 hover:bg-slate-800 transition"
            >
              <div className="text-5xl mb-5">📂</div>

              <h3 className="text-2xl font-bold text-cyan-400">
                History
              </h3>

              <p className="text-slate-400 mt-4">
                View and manage your previously saved
                message and URL checking history.
              </p>

              <div className="mt-6 rounded-lg bg-cyan-500 py-3 font-bold text-slate-950">
                View History
              </div>
            </Link>

          </div>

          <p className="text-center text-slate-500 text-sm mt-10">
            © 2026 CyberNova. Stay Safe Online.
          </p>

        </div>
      </main>
    </ProtectedRoute>
  );
}
