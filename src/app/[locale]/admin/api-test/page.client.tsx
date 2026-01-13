'use client';

import { useState, useEffect } from 'react';

export default function ConfigTestPageClient() {
  const [status, setStatus] = useState<string>('Checking...');
  const [configUrl, setConfigUrl] = useState<string>('');
  const [testResult, setTestResult] = useState<any>(null);

  useEffect(() => {
    const url = '/config.json';
    setConfigUrl(url);
    
    // Test loading config file
    fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    })
      .then((res) => {
        if (res.ok) {
          return res.json().then((data: any) => {
            setStatus('✅ Config file is accessible!');
            setTestResult({ success: true, data: { loaded: true, keys: Object.keys(data || {}) }, status: res.status });
          });
        } else {
          setStatus(`⚠️ Config file returned ${res.status}`);
          setTestResult({ success: false, status: res.status, error: res.statusText });
        }
      })
      .catch((error) => {
        setStatus('❌ Config file is not accessible');
        setTestResult({ success: false, error: error.message });
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Configuration Test</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Status</h2>
          <p className="text-lg mb-2">Config File: <code className="bg-gray-100 px-2 py-1 rounded">{configUrl}</code></p>
          <p className="text-lg font-semibold">{status}</p>
        </div>

        {testResult && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Test Result</h2>
            <pre className="bg-gray-100 p-4 rounded overflow-auto">
              {JSON.stringify(testResult, null, 2)}
            </pre>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">How It Works</h2>
          <ul className="space-y-2">
            <li>
              <strong>✅ Config file accessible:</strong> The static JSON config file is loading correctly. 
              This serves as the configuration for your site.
            </li>
            <li>
              <strong>Static Site:</strong> This project is fully static with no server-side dependencies.
              Config is loaded from <code>/config.json</code> only.
            </li>
            <li>
              <strong>Export Config:</strong> Use the &quot;Export Config as JSON&quot; button in the Settings tab 
              to download the current configuration and update <code>public/config.json</code>.
            </li>
          </ul>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <h3 className="font-semibold mb-2">✅ Static Site Ready</h3>
          <p className="mb-4">
            This site is configured for static hosting (GitHub Pages, Cloudflare Pages, Netlify, etc.).
            No backend or server-side storage is required.
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Config is loaded from <code>/config.json</code> only</li>
            <li>No localStorage, API endpoints, or KV storage needed</li>
            <li>Export config from admin panel to update the JSON file</li>
            <li>Fully compatible with static hosting platforms</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

