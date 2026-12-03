import React, { useState } from 'react';
import { NewsItem, TimelineCategory } from '../types';
import { Newspaper } from 'lucide-react';

interface TimelineTabProps {
  timeline: NewsItem[];
}

export const TimelineTab: React.FC<TimelineTabProps> = ({ timeline }) => {
  const [selectedCategory, setSelectedCategory] = useState<TimelineCategory>('all');

  const categories: { id: TimelineCategory; label: string }[] = [
    { id: 'all', label: 'All Updates' },
    { id: 'spacex', label: 'SpaceX' },
    { id: 'starcloud', label: 'Starcloud' },
    { id: 'google', label: 'Google' },
    { id: 'europe', label: 'Europe' },
    { id: 'hardware', label: 'Hardware / NVIDIA' },
    { id: 'entrants', label: 'New Entrants' },
  ];

  const filteredTimeline = selectedCategory === 'all' 
    ? timeline 
    : timeline.filter(item => item.category === selectedCategory);

  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-white flex items-center gap-2">
            <Newspaper className="w-8 h-8 text-indigo-400" /> Industry Intelligence & News Timeline
          </h2>
          <p className="text-slate-400 text-sm mt-1">Verified milestones, regulatory filings, venture rounds, and technical breakthroughs (2024–2027+)</p>
        </div>
        
        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2 text-xs">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg font-medium transition ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Breaking Story */}
      <div className="glass-card p-8 rounded-3xl border border-indigo-500/30 relative overflow-hidden bg-gradient-to-br from-indigo-950/50 via-slate-900/80 to-purple-950/50">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="px-2.5 py-1 rounded-full bg-pink-500 text-white text-[11px] font-extrabold uppercase tracking-wider">BREAKING DEVELOPMENT</span>
          <span className="text-xs font-mono text-slate-400">25 November 2026</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
          FCC Authorizes SpaceX "Starmind": Up to 1 Million AI1 Orbital Data Center Satellites
        </h3>
        <p className="text-slate-300 leading-relaxed max-w-4xl text-sm sm:text-base mb-6">
          The FCC has given SpaceX the first-ever authorization for an orbital data center constellation: <strong>Starmind</strong>, up to <strong>one million</strong> solar-powered compute satellites in 500–1,002 km shells. SpaceX must have its first satellite operating by <strong>November 2033</strong>, 10% of the fleet by 2035 and 50% by 2038. Each first-generation <strong>AI1</strong> satellite stands <strong>20 meters tall</strong> with a <strong>70-meter wingspan</strong> and delivers 150 kW peak compute. It is built around <strong>NVIDIA Kyber Galaxy</strong>, a space-rated Vera Rubin NVL72 rack unveiled on 1 December 2026, and relays results to Earth over Starlink's laser mesh. Musk is targeting first launches in <strong>Q4 2027</strong> on Starship, with "significant scale" in 2028.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400 block">Payload Platform</span>
            <span className="font-bold text-white text-sm">AI1 Satellite Bus</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400 block">Compute Partner</span>
            <span className="font-bold text-indigo-400 text-sm">NVIDIA Kyber Galaxy</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400 block">FCC Authorization</span>
            <span className="font-bold text-emerald-400 text-sm">1,000,000 Satellites</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400 block">Launch Target</span>
            <span className="font-bold text-pink-400 text-sm">Q4 2027 (Starship)</span>
          </div>
        </div>
      </div>

      {/* Feed List */}
      <div className="space-y-6">
        {filteredTimeline.map((item) => (
          <div key={item.id} className="glass-card p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-xs font-bold">
                  {item.date}
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] uppercase font-mono">
                  {item.badge}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map(tag => (
                  <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
            <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
            <p className="text-sm text-slate-300 leading-relaxed">{item.summary}</p>
            {item.source_url && (
              <a
                href={item.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
              >
                Source &rarr;
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
