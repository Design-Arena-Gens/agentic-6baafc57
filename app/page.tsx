'use client';

import React, { useState } from 'react';

export default function HomePage() {
  const [message, setMessage] = useState<string>('Hello Vercel!');
  const [response, setResponse] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  async function sendEcho(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResponse('');
    try {
      const res = await fetch('/api/echo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      const json = await res.json();
      setResponse(JSON.stringify(json, null, 2));
    } catch (err) {
      setError('Failed to reach API');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Agentic Starter</h1>
        <p className="lead">Next.js 14 + API route. Deployed to Vercel.</p>
        <form className="form" onSubmit={sendEcho}>
          <input
            className="input"
            placeholder="Type a message to echo"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button className="button" type="submit" disabled={loading}>
            {loading ? 'Sending?' : 'Send'}
          </button>
        </form>
        {error && <p style={{ color: '#ff6b6b', marginTop: 12 }}>{error}</p>}
        {response && (
          <div style={{ marginTop: 16 }}>
            <p>API response:</p>
            <pre>{response}</pre>
          </div>
        )}
        <div className="footer">
          <a href="/api/echo" style={{ color: '#9db0cc' }}>Open GET /api/echo</a>
        </div>
      </div>
    </div>
  );
}
