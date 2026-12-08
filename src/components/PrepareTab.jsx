import React, { useState } from 'react';
import { CHECKLIST } from '../data/jabalpur';

export default function PrepareTab() {
  const [phase, setPhase] = useState('before');
  const [checked, setChecked] = useState(() => {
    try {
      const saved = localStorage.getItem('ms_checklist');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggle = (key) => {
    const next = { ...checked, [key]: !checked[key] };
    setChecked(next);
    localStorage.setItem('ms_checklist', JSON.stringify(next));
  };

  const items = CHECKLIST[phase];

  return (
    <div className="p-3 pb-24 max-w-2xl mx-auto space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 mb-3">Monsoon Preparedness Checklist</h2>
        <div className="grid grid-cols-3 gap-2 mb-4">
          {['before', 'during', 'after'].map((p) => (
            <button
              key={p}
              onClick={() => setPhase(p)}
              className={`py-2 rounded-lg text-xs font-bold capitalize ${
                phase === p
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {p} Flood
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {items.map((text, idx) => {
            const key = `${phase}_${idx}`;
            const isDone = !!checked[key];
            return (
              <label
                key={key}
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition ${
                  isDone ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isDone}
                  onChange={() => toggle(key)}
                  className="mt-0.5 h-4 w-4 accent-emerald-600"
                />
                <span className={`text-sm ${isDone ? 'line-through text-slate-500' : 'text-slate-800'}`}>
                  {text}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
