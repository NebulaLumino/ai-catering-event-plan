'use client';

import { useState } from 'react';

export default function CateringPlannerPage() {
  const [form, setForm] = useState({
    eventType: '',
    guestCount: '',
    budgetPerHead: '',
    dietaryRestrictions: '',
    serviceStyle: '',
    eventDuration: '',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const renderMarkdown = (text: string) => {
    return text
      .replace(/##\s+(.*)/g, '<h2 class="text-rose-400 font-bold text-base mt-5 mb-2 uppercase tracking-wide">$1</h2>')
      .replace(/###\s+(.*)/g, '<h3 class="text-white font-semibold text-sm mt-3 mb-1">$1</h3>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
      .replace(/\n\n/g, '</p><p class="text-gray-300 my-3">')
      .replace(/\n/g, '<br/>');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="border-b border-rose-500/20 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-600 flex items-center justify-center text-xl">🎉</div>
          <div>
            <h1 className="text-lg font-bold text-white">AI Catering Event Planner</h1>
            <p className="text-xs text-gray-400">Banquet order, staffing & timeline generator</p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-gray-900/60 border border-rose-500/20 rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-rose-400 uppercase tracking-wider mb-4">Event Details</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Event Type</label>
                  <select name="eventType" value={form.eventType} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:border-rose-500 focus:outline-none transition">
                    <option value="">Select type...</option>
                    <option value="Corporate Lunch">Corporate Lunch</option>
                    <option value="Corporate Dinner">Corporate Dinner</option>
                    <option value="Wedding Reception">Wedding Reception</option>
                    <option value="Wedding Ceremony & Reception">Wedding Ceremony & Reception</option>
                    <option value="Birthday Party">Birthday Party</option>
                    <option value="Anniversary Dinner">Anniversary Dinner</option>
                    <option value="Baby Shower">Baby Shower</option>
                    <option value="Bridal Shower">Bridal Shower</option>
                    <option value="Holiday Party">Holiday Party</option>
                    <option value="Gala / Fundraiser">Gala / Fundraiser</option>
                    <option value="Awards Banquet">Awards Banquet</option>
                    <option value="Graduation Party">Graduation Party</option>
                    <option value="Private Dinner Party">Private Dinner Party</option>
                    <option value="Cocktail Reception">Cocktail Reception</option>
                    <option value="Product Launch">Product Launch</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Guest Count</label>
                  <input name="guestCount" type="number" value={form.guestCount} onChange={handleChange} required placeholder="e.g. 75" min="5" max="2000" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:border-rose-500 focus:outline-none transition" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Budget Per Head</label>
                  <select name="budgetPerHead" value={form.budgetPerHead} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:border-rose-500 focus:outline-none transition">
                    <option value="">Select budget...</option>
                    <option value="$15/person">$15/person ( Casual / Buffet )</option>
                    <option value="$25/person">$25/person ( Casual Sit-Down )</option>
                    <option value="$40/person">$40/person ( Mid-Range )</option>
                    <option value="$60/person">$60/person ( Upscale )</option>
                    <option value="$85/person">$85/person ( Premium )</option>
                    <option value="$125/person">$125/person ( Luxury )</option>
                    <option value="$175/person">$175/person ( Fine Dining / Gala )</option>
                    <option value="$250+/person">$250+/person ( Ultra-Luxury Tasting )</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Dietary Restrictions</label>
                  <select name="dietaryRestrictions" value={form.dietaryRestrictions} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:border-rose-500 focus:outline-none transition">
                    <option value="None specified">None specified</option>
                    <option value="Vegetarian">Vegetarian</option>
                    <option value="Vegan">Vegan</option>
                    <option value="Gluten-Free">Gluten-Free</option>
                    <option value="Mixed (Vegetarian + GF)">Mixed (Vegetarian + GF)</option>
                    <option value="Halal">Halal</option>
                    <option value="Kosher">Kosher</option>
                    <option value="Nut-Free">Nut-Free</option>
                    <option value="Dairy-Free">Dairy-Free</option>
                    <option value="Multiple (specify in notes)">Multiple (specify in notes)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Service Style</label>
                  <select name="serviceStyle" value={form.serviceStyle} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:border-rose-500 focus:outline-none transition">
                    <option value="">Select style...</option>
                    <option value="Plated (Sit-Down)">Plated (Sit-Down)</option>
                    <option value="Buffet">Buffet</option>
                    <option value="Family-Style">Family-Style</option>
                    <option value="Cocktail (Passed Hors d&apos;oeuvres)">Cocktail (Passed Hors d&apos;oeuvres)</option>
                    <option value="Action Stations">Action Stations</option>
                    <option value="Combination (Cocktail + Plated)">Combination (Cocktail + Plated)</option>
                    <option value="Combination (Cocktail + Buffet)">Combination (Cocktail + Buffet)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Event Duration</label>
                  <select name="eventDuration" value={form.eventDuration} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:border-rose-500 focus:outline-none transition">
                    <option value="">Select duration...</option>
                    <option value="1 hour (Cocktail Only)">1 hour (Cocktail Only)</option>
                    <option value="2 hours">2 hours</option>
                    <option value="3 hours">3 hours</option>
                    <option value="4 hours">4 hours</option>
                    <option value="5 hours">5 hours</option>
                    <option value="6+ hours (Full Day)">6+ hours (Full Day)</option>
                  </select>
                </div>
                <button type="submit" disabled={loading} className="w-full bg-rose-600 hover:bg-rose-500 disabled:bg-rose-800 text-white font-semibold py-3 rounded-xl text-sm transition flex items-center justify-center gap-2">
                  {loading ? (
                    <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z" /></svg> Planning Event...</>
                  ) : (
                    <>📋 Generate Event Plan</>
                  )}
                </button>
              </form>
              {error && <p className="mt-3 text-red-400 text-sm bg-red-900/20 border border-red-500/30 rounded-lg px-3 py-2">{error}</p>}
            </div>
          </div>

          <div className="lg:col-span-3">
            {!result && !loading && (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-rose-500/20 rounded-2xl bg-gray-900/30">
                <div className="text-5xl mb-4">🎊</div>
                <h3 className="text-lg font-semibold text-gray-300 mb-2">Event Plan Will Appear Here</h3>
                <p className="text-sm text-gray-500 max-w-xs">Fill in your event details to generate a complete banquet order, staffing plan, and timeline.</p>
              </div>
            )}
            {loading && (
              <div className="flex flex-col items-center justify-center h-64">
                <div className="relative w-16 h-16 mb-4">
                  <div className="absolute inset-0 border-4 border-rose-600/30 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-rose-400 text-sm font-medium">Planning your event...</p>
                <p className="text-gray-500 text-xs mt-1">Calculating quantities, staffing, timeline</p>
              </div>
            )}
            {result && (
              <div className="bg-gray-900/60 border border-rose-500/20 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-rose-400">📋 Event Plan & Banquet Order</h3>
                  <button onClick={() => navigator.clipboard.writeText(result)} className="text-xs text-gray-400 hover:text-white transition">📋 Copy</button>
                </div>
                <div className="prose prose-invert prose-sm max-w-none text-gray-300 overflow-auto max-h-[80vh]" dangerouslySetInnerHTML={{ __html: renderMarkdown(result) }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
