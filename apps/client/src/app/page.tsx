"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setShortUrl("");
    try {
      const res = await fetch("http://localhost:4000/url/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (res.ok && data.shortUrl) {
        setShortUrl(data.shortUrl);
      } else {
        setError(data.message || "Failed to shorten URL");
      }
    } catch (err) {
      console.error(err);
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className="title is-3">URL Shortener</h1>
        <form onSubmit={handleSubmit} style={{ width: 400, maxWidth: "90%" }}>
          <div className="field has-addons">
            <div className="control is-expanded">
              <input
                className="input"
                type="url"
                placeholder="Enter URL to shorten"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>
            <div className="control">
              <button
                className="button is-primary"
                type="submit"
                disabled={loading}
              >
                {loading ? "Shortening..." : "Shorten"}
              </button>
            </div>
          </div>
        </form>
        {shortUrl && (
          <div className="notification is-success mt-4">
            Shortened URL:{" "}
            <a href={shortUrl} target="_blank" rel="noopener noreferrer">
              {shortUrl}
            </a>
          </div>
        )}
        {error && <div className="notification is-danger mt-4">{error}</div>}
      </main>
    </div>
  );
}
