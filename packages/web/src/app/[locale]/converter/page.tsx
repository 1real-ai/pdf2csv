'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

export default function Converter() {
  const t = useTranslations();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/convert', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setResult(data.csv);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-white mb-8 text-center">{t('nav.converter')}</h1>

        <form onSubmit={handleUpload} className="bg-slate-800 p-8 rounded-lg border border-slate-700">
          <label className="block border-2 border-dashed border-slate-600 rounded-lg p-8 text-center cursor-pointer hover:border-blue-400 transition">
            <p className="text-slate-400 mb-2">Upload PDF</p>
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="hidden"
            />
            <p className="text-sm text-slate-500">{file?.name || 'Click to select file'}</p>
          </label>

          <button
            type="submit"
            disabled={!file || loading}
            className="w-full mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 text-white font-semibold rounded-lg transition"
          >
            {loading ? 'Converting...' : 'Convert to CSV'}
          </button>
        </form>

        {result && (
          <div className="mt-8 bg-slate-800 p-8 rounded-lg border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-4">Result:</h2>
            <pre className="bg-slate-900 p-4 rounded text-slate-300 text-sm overflow-auto max-h-96">
              {result}
            </pre>
            <button
              onClick={() => {
                const element = document.createElement('a');
                element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(result));
                element.setAttribute('download', 'data.csv');
                element.style.display = 'none';
                document.body.appendChild(element);
                element.click();
                document.body.removeChild(element);
              }}
              className="mt-4 w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
            >
              Download CSV
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
