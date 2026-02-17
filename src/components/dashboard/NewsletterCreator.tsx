// components/dashboard/NewsletterCurator.tsx
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function NewsletterCurator() {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [frequency, setFrequency] = useState<'daily' | 'weekly'>('weekly');

  async function handleGenerateNewsletter() {
    setLoading(true);
    setPreview(null);

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ frequency })
      });

      const data = await res.json();
      setPreview(data.preview);
    } catch (err) {
      console.error(err);
      setPreview('Something went wrong. Try again later.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 bg-zinc-950 border border-white/10 rounded-2xl space-y-4">
      <h2 className="text-2xl font-bold">AI Newsletter Curator</h2>
      <p className="text-gray-400">
        Generate a daily or weekly industry digest to position yourself as a market authority.
      </p>

      <div className="flex items-center gap-4">
        <select
          value={frequency}
          onChange={(e) => setFrequency(e.target.value as 'daily' | 'weekly')}
          className="bg-black border border-white/10 rounded-lg px-3 py-2 text-white"
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
        </select>

        <Button onClick={handleGenerateNewsletter} disabled={loading}>
          {loading ? 'Generating...' : 'Generate Newsletter'} <ArrowRight className="w-4 h-4" />
        </Button>
      </div>

      {preview && (
        <div className="mt-6 p-4 border border-white/10 rounded-lg bg-white/5 overflow-auto max-h-96 text-gray-300">
          <pre className="whitespace-pre-wrap">{preview}</pre>
        </div>
      )}
    </div>
  );
}
