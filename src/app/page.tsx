'use client';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function CompetitiveResponsePage() {
  const [form, setForm] = useState({ competitorAction: '', marketPosition: '', segment: '', timeline: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: `Generate a competitive response plan for:

**Competitor Action:** ${form.competitorAction}
**Your Market Position:** ${form.marketPosition}
**Customer Segment Affected:** ${form.segment}
**Timeline:** ${form.timeline}

Include:
1. Situation analysis (what happened, why it matters)
2. Options considered (3 response paths)
3. Recommended response with rationale
4. Customer-facing messaging
5. Internal sales team communication
6. Monitoring and follow-up plan
7. Success metrics`,
      }),
    });
    const data = await res.json();
    setOutput(data.result || 'Error generating response plan.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent mb-2">AI Competitive Response Generator</h1>
        <p className="text-slate-400 mb-8">Generate competitive response plans with situation analysis and customer messaging</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Competitor Action</label>
                <textarea className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm resize-y h-16" placeholder="e.g., Competitor X just launched a feature we don&apos;t have at 30% lower price" value={form.competitorAction} onChange={e => setForm({ ...form, competitorAction: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Your Market Position</label>
                <textarea className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm resize-y h-16" placeholder="e.g., Premium B2B SaaS, mid-market focus, strong enterprise relationships" value={form.marketPosition} onChange={e => setForm({ ...form, marketPosition: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Customer Segment Affected</label>
                <input className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" placeholder="e.g., Mid-market SaaS companies, 50-200 employees" value={form.segment} onChange={e => setForm({ ...form, segment: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Timeline / Urgency</label>
                <input className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" placeholder="e.g., Within 2 weeks, long-term strategic" value={form.timeline} onChange={e => setForm({ ...form, timeline: e.target.value })} />
              </div>
              <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-all">
                {loading ? 'Generating Response...' : 'Generate Competitive Response'}
              </button>
            </form>
          </div>
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-orange-300">Response Plan</h2>
            <div className="h-[500px] overflow-y-auto">
              {output ? <div className="text-slate-200 leading-relaxed"><ReactMarkdown>{output}</ReactMarkdown></div> : <p className="text-slate-500 italic">Your response plan will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
