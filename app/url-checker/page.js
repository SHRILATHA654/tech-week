
"use client";

import { useState } from "react";

export default function URLChecker() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);

  const shortenedDomains = [
    "bit.ly",
    "tinyurl.com",
    "t.co",
    "is.gd",
    "cutt.ly",
    "ow.ly",
    "shorturl.at",
    "rb.gy",
    "rebrand.ly"
  ];

  const suspiciousWords = [
    "login",
    "verify",
    "account",
    "password",
    "bank",
    "payment",
    "free",
    "prize",
    "claim",
    "update",
    "confirm",
    "wallet"
  ];

  function checkURL() {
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
      setResult({
        type: "danger",
        title: "Invalid URL",
        description: "Please enter a valid website URL.",
        warnings: ["Invalid URL format"]
      });
      return;
    }

    const warnings = [];
    const hostname = parsedURL.hostname.toLowerCase();
    const fullURL = parsedURL.href.toLowerCase();

    // Check for HTTP
    if (parsedURL.protocol === "http:") {
      warnings.push("Website does not use HTTPS");
    }

    // Check shortened URLs
    if (shortenedDomains.includes(hostname)) {
      warnings.push("Shortened URL detected");
    }

    // Check IP address
    const isIPAddress =
      /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname) ||
      /^\[[0-9a-f:]+\]$/i.test(hostname);

    if (isIPAddress) {
      warnings.push("Website uses an IP address instead of a domain name");
    }

    // Check suspicious words
    const foundWords = suspiciousWords.filter(word =>
      fullURL.includes(word)
    );

    if (foundWords.length > 0) {
      warnings.push(
        "Suspicious words detected: " + foundWords.join(", ")
      );
    }

    // Check unusual subdomains
    const subdomainCount = hostname.split(".").length - 2;

    if (subdomainCount > 2) {
      warnings.push("Unusually large number of subdomains");
    }

    // Check hidden credentials
    if (parsedURL.username || parsedURL.password) {
      warnings.push("URL contains hidden username or password information");
    }

    // Check punycode
    if (hostname.includes("xn--")) {
      warnings.push("Internationalized or potentially deceptive domain detected");
    }

    // Check suspicious file extensions
    if (/\.(exe|apk|scr|bat|msi|zip)$/i.test(parsedURL.pathname)) {
      warnings.push("URL points to a potentially risky downloadable file");
    }

    if (warnings.length >= 3) {
      setResult({
        type: "danger",
        title: "High Risk URL",
        description:
          "This URL contains multiple suspicious indicators. Avoid opening it.",
        warnings
      });
    } else if (warnings.length > 0) {
      setResult({
        type: "warning",
        title: "Suspicious URL",
        description:
          "Some suspicious indicators were found. Be careful before visiting this website.",
        warnings
      });
    } else {
      setResult({
        type: "safe",
        title: "No Obvious Warning Signs",
        description:
          "No suspicious indicators were detected by our basic URL checks. This does not guarantee that the website is safe.",
        warnings: []
      });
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
    <main className="message-page">

      <nav className="message-nav">
        <div className="brand">
          <span className="brand-icon">🛡️</span>
          <span>CyberNova</span>
        </div>
        <span className="nav-label">URL PROTECTION</span>
      </nav>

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
  );
}

