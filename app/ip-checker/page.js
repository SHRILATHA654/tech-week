
"use client";

import { useState } from "react";
import { useAuth } from "../../src/app/context/AuthContext";
import ProtectedRoute from "../../src/app/components/ProtectedRoute";
import { useRouter } from "next/navigation";

export default function IPChecker() {
  const [ip, setIp] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { user, logout } = useAuth();
  const router = useRouter();

  async function handleLogout() {
    try {
      await logout();
      router.replace("/login");
    } catch {
      alert("Logout failed. Please try again.");
    }
  }

  async function checkIP() {
    setLoading(true);
    setError("");
    setData(null);

    try {
      const enteredIP = ip.trim();

      const apiURL = enteredIP
        ? `https://ipapi.co/${encodeURIComponent(enteredIP)}/json/`
        : "https://ipapi.co/json/";

      const response = await fetch(apiURL);

      if (!response.ok) {
        throw new Error("Unable to contact the IP information service.");
      }

      const result = await response.json();

      if (result.error) {
        throw new Error(result.reason || "Invalid IP address.");
      }

      setData(result);
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function clearData() {
    setIp("");
    setData(null);
    setError("");
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-slate-950 text-white">

        {/* Navigation Bar */}
        <nav className="flex flex-wrap justify-between items-center gap-4 px-6 py-5 border-b border-slate-800">

          <h1
            onClick={() => router.push("/")}
            className="text-xl font-bold cursor-pointer"
          >
            🛡️ CyberNova
          </h1>

          <div className="flex flex-wrap items-center gap-4">

            <button
              onClick={() => router.push("/")}
              className="text-slate-300 hover:text-cyan-400"
            >
              Home
            </button>

            <button
              onClick={() => router.push("/ip-checker")}
              className="text-cyan-400 font-semibold"
            >
              IP Checker
            </button>

            <button
              onClick={() => router.push("/history")}
              className="text-slate-300 hover:text-cyan-400"
            >
              History
            </button>

            <button
              onClick={handleLogout}
              className="rounded-lg border border-red-500 px-4 py-2 text-red-400 hover:bg-red-500 hover:text-white"
            >
              Logout
            </button>

          </div>
        </nav>

        <p className="text-center text-slate-400 text-sm mt-4">
          {user?.email}
        </p>

        <section className="max-w-3xl mx-auto px-5 py-12">

          <div className="text-center mb-10">

            <span className="text-cyan-400 text-sm font-semibold">
              PUBLIC REST API INTEGRATION
            </span>

            <h2 className="text-4xl font-bold mt-3">
              IP Address Checker
            </h2>

            <p className="text-slate-400 mt-3">
              Retrieve approximate location and network
              information using an external API.
            </p>

          </div>

          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6">

            <label className="block mb-3 font-semibold">
              Enter an IP address (optional)
            </label>

            <input
              type="text"
              value={ip}
              onChange={(e) => setIp(e.target.value)}
              placeholder="Example: 8.8.8.8 (leave empty for your public IP)"
              className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 outline-none focus:border-cyan-400"
            />

            <div className="flex gap-3 mt-5">

              <button
                onClick={checkIP}
                disabled={loading}
                className="flex-1 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 rounded-lg py-3 font-semibold"
              >
                {loading ? "Fetching Information..." : "Check IP"}
              </button>

              <button
                onClick={clearData}
                className="border border-slate-500 rounded-lg px-5 py-3 hover:bg-slate-800"
              >
                Clear
              </button>

            </div>

            {loading && (
              <p className="text-center text-cyan-400 mt-6">
                Please wait. Fetching data from the API...
              </p>
            )}

            {error && (
              <div className="mt-6 bg-red-950 border border-red-500 rounded-lg p-4">

                <h3 className="font-bold text-red-400">
                  API Error
                </h3>

                <p className="text-red-200 mt-2">
                  {error}
                </p>

              </div>
            )}

            {data && (
              <div className="mt-7">

                <h3 className="text-xl font-bold text-cyan-400 mb-4">
                  IP Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {[
                    ["IP Address", data.ip],
                    ["City", data.city],
                    ["Region", data.region],
                    ["Country", data.country_name],
                    ["Postal Code", data.postal],
                    ["Timezone", data.timezone],
                    ["Organization", data.org],
                    ["ISP Network", data.asn],
                    ["Latitude", data.latitude],
                    ["Longitude", data.longitude]
                  ].map(([label, value]) => (

                    <div
                      key={label}
                      className="bg-slate-800 rounded-lg p-4"
                    >

                      <p className="text-sm text-slate-400">
                        {label}
                      </p>

                      <p className="font-semibold mt-1 break-words">
                        {value ?? "Not available"}
                      </p>

                    </div>

                  ))}

                </div>

                <p className="text-xs text-slate-400 mt-5">
                  Location information is approximate and may
                  not identify the exact physical location.
                </p>

              </div>
            )}

          </div>

          <p className="text-center text-slate-500 text-sm mt-8">
            CyberNova © 2026 | Stay Alert. Stay Protected.
          </p>

        </section>

      </main>
    </ProtectedRoute>
  );
}
