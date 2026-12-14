'use client';

import { useState } from 'react';

export default function BotIdTestPage() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  async function runCheck() {
    setLoading(true);
    setResult('');
    try {
      const response = await fetch('/api/botid-check', { method: 'POST' });
      const data = await response.json();
      setResult(data.message || (response.ok ? 'BotID check passed.' : 'BotID check did not pass.'));
    } catch {
      setResult('The test could not reach the verification endpoint. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 680, margin: '80px auto', padding: '24px', fontFamily: 'Arial, sans-serif' }}>
      <h1>SMRE BotID Preview Test</h1>
      <p>This temporary page checks BotID without submitting a lead or contacting Follow Up Boss.</p>
      <button onClick={runCheck} disabled={loading} style={{ padding: '12px 20px', cursor: 'pointer' }}>
        {loading ? 'Checking…' : 'Run BotID browser check'}
      </button>
      {result && <p role="status" style={{ marginTop: 24 }}>{result}</p>}
    </main>
  );
}
