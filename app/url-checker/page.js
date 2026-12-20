
"use client";

import { useState } from "react";
import { useAuth } from "../../src/app/context/AuthContext";
import ProtectedRoute from "../../src/app/components/ProtectedRoute";
import { useRouter } from "next/navigation";
import { saveHistory } from "../../src/app/lib/historyService";

export default function URLChecker() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);

  const { user, logout } = useAuth();
  const router = useRouter();

  async function handleLogout() {
    try {
      await logout();
      router.replace("/login");
    } catch (error) {
      alert("Logout failed. Please try again.");
    }
  }

  const shortenedDomains = [
    "bit.ly", "tinyurl.com", "t.co", "is.gd",
    "cutt.ly", "ow.ly", "shorturl.at", "rb.gy",
    "rebrand.ly"
  ];

  const suspiciousWords = [
    "login", "verify", "account", "password",
    "bank", "payment", "free", "prize",
    "claim", "update", "confirm", "wallet"
  ];

  async function checkURL() {
    if (!url.trim()) {
      setResult({
        type: "empty",
        title: "URL Required",
        description: "Please enter a website URL to check.",
        warnings: []
      });
      return;
    }

    let parsedURL;
    let finalResult;

    try {
      const inputURL = /^https?:\/\//i.test(url.trim())
        ? url.trim()
        : "https://" + url.trim();

      parsedURL = new URL(inputURL);

      if (
        parsedURL.protocol !== "http:" &&
        parsedURL.protocol !== "https:"
      ) {
        throw new Error("Invalid protocol");
      }
    } catch {
      finalResult = {
        type: "danger",
        title: "Invalid URL",
        description: "Please enter a valid website URL.",
        warnings: ["Invalid URL format"]
      };

      setResult(finalResult);

      if (user) {
        try {
          await saveHistory(user.uid, {
            type: "URL Check",
            content: url,
            result: finalResult.title,
            warnings: finalResult.warnings
          });
        } catch (error) {
          console.error("Failed to save URL history:", error);
        }
      }

      return;
    }

    const warnings = [];
    const hostname = parsedURL.hostname.toLowerCase();
    const fullURL = parsedURL.href.toLowerCase();

    if (parsedURL.protocol === "http:") {
      warnings.push("Website does not use HTTPS");
    }

    if (shortenedDomains.includes(hostname)) {
      warnings.push("Shortened URL detected");
    }

    const isIPAddress =
      /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname) ||
      /^\[[0-9a-f:]+\]$/i.test(hostname);

    if (isIPAddress) {
      warnings.push("Website uses an IP address instead of a domain name");
    }

    const foundWords = suspiciousWords.filter(word =>
      fullURL.includes(word)
    );

    if (foundWords.length > 0) {
      warnings.push(
        "Suspicious words detected: " + foundWords.join(", ")
      );
    }

    const subdomainCount = hostname.split(".").length - 2;

    if (subdomainCount > 2) {
      warnings.push("Unusually large number of subdomains");
    }

    if (parsedURL.username || parsedURL.password) {
      warnings.push("URL contains hidden username or password information");
    }

    if (hostname.includes("xn--")) {
      warnings.push("Internationalized or potentially deceptive domain detected");
    }

    if (/\.(exe|apk|scr|bat|msi|zip)$/i.test(parsedURL.pathname)) {
      warnings.push("URL points to a potentially risky downloadable file");
    }

    if (warnings.length >= 3) {
      finalResult = {
        type: "danger",
        title: "High Risk URL",
        description:
          "This URL contains multiple suspicious indicators. Avoid opening it.",
        warnings
      };
    } else if (warnings.length > 0) {
      finalResult = {
        type: "warning",
        title: "Suspicious URL",
        description:
          "Some suspicious indicators were found. Be careful before visiting this website.",
        warnings
      };
    } else {
      finalResult = {
        type: "safe",
        title: "No Obvious Warning Signs",
        description:
          "No suspicious indicators were detected by our basic URL checks. This does not guarantee that the website is safe.",
        warnings: []
      };
    }

    setResult(finalResult);

    // Save URL checking result to Firebase
    if (user) {
      try {
        await saveHistory(user.uid, {
          type: "URL Check",
          content: url,
          result: finalResult.title,
          warnings: finalResult.warnings
        });
      } catch (error) {
        console.error("Failed to save URL history:", error);
      }
    }
  }

  function clearURL() {
    setUrl("");
    setResult(null);
  }

  function useSample(sample) {
    setUrl(sample);
    setResult(null);
  }

  return (
    <ProtectedRoute>
      <main className="message-page">

        <nav className="message-nav">
          <div className="brand">
            <span className="brand-icon">🛡️</span>
            <span>CyberNova</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="nav-label">URL PROTECTION</span>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-red-500 px-3 py-2 text-red-400 hover:bg-red-500 hover:text-white"
            >
              Logout
            </button>
          </div>
        </nav>

        <p className="text-center text-slate-400 text-sm mt-4">
          {user?.email}
        </p>

        <section className="message-hero">
          <span className="top-label">SMART URL ANALYSIS</span>

          <h1>
            Check Before You <span>Click.</span>
          </h1>

          <p>
            Identify suspicious links and possible phishing
            indicators before visiting a website.
          </p>
        </section>

        <section className="message-card">

          <div className="card-heading">
            <div>
              <h2>URL Checker</h2>
              <p>Paste a website link to check for suspicious indicators.</p>
            </div>
            <span className="lock-icon">🔒</span>
          </div>

          <input
            type="text"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setResult(null);
            }}
            placeholder="Enter website URL (e.g. https://example.com)"
            className="url-input"
          />

          <div className="sample-area">
            <span>TRY SAMPLE:</span>

            <button
              className="sample-button"
              onClick={() => useSample("http://192.168.1.1/login/verify")}
            >
              Suspicious URL
            </button>

            <button
              className="sample-button"
              onClick={() => useSample("https://www.wikipedia.org")}
            >
              Normal URL
            </button>
          </div>

          <div className="action-buttons">
            <button className="check-button" onClick={checkURL}>
              🛡️ Check URL
            </button>

            <button className="clear-button" onClick={clearURL}>
              Clear
            </button>
          </div>

          {result && (
            <div className={`analysis-result ${result.type}`}>
              <div className="result-heading">
                <span>
                  {result.type === "danger"
                    ? "🚨"
                    : result.type === "warning"
                    ? "⚠️"
                    : result.type === "safe"
                    ? "✅"
                    : "ℹ️"}
                </span>

                <h3>{result.title}</h3>
              </div>

              <p>{result.description}</p>

              {result.warnings.length > 0 && (
                <div className="warning-list">
                  <strong>Detection details:</strong>

                  <div className="word-tags">
                    {result.warnings.map((warning, index) => (
                      <span key={index}>{warning}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="privacy-note">
            <span>🔐</span>
            URL checking uses basic rule-based analysis.
            No external API or backend is connected.
          </div>

        </section>

        <footer className="message-footer">
          <p>Stay Alert. Stay Protected.</p>
          <span>CyberNova © 2026</span>
        </footer>

      </main>
    </ProtectedRoute>
  );
}
