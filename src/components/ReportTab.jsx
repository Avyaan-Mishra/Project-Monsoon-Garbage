import React, { useState, useMemo } from 'react';
import { HAZARD_TYPES, JABALPUR_AREAS, compressImageToBase64 } from '../data/jabalpur';

export default function ReportTab({
  reports,
  pendingPin,
  onClearPin,
  onAddReport,
  onUpvote,
  onResolve,
  onGoToMap,
}) {
  const [type, setType] = useState(HAZARD_TYPES[0].id);
  const [area, setArea] = useState(JABALPUR_AREAS[0].name);
  const [note, setNote] = useState('');
  const [photo, setPhoto] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handlePhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const b64 = await compressImageToBase64(file);
    setPhoto(b64);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    setSubmitting(true);
    const chosenArea = JABALPUR_AREAS.find((a) => a.name === area) || JABALPUR_AREAS[0];
    const lat = pendingPin ? pendingPin.lat : chosenArea.lat + (Math.random() - 0.5) * 0.005;
    const lng = pendingPin ? pendingPin.lng : chosenArea.lng + (Math.random() - 0.5) * 0.005;

    onAddReport({
      id: 'r_' + Date.now(),
      type,
      area,
      lat,
      lng,
      note: note.trim(),
      photo,
      upvotes: 1,
      resolved: false,
      createdAt: Date.now(),
    });
    setNote('');
    setPhoto('');
    onClearPin();
    setSubmitting(false);
  };

  const countsByType = useMemo(() => {
    return HAZARD_TYPES.map((h) => ({
      ...h,
      count: reports.filter((r) => r.type === h.id && !r.resolved).length,
    }));
  }, [reports]);

  const topAreas = useMemo(() => {
    const map = {};
    reports.forEach((r) => {
      map[r.area] = (map[r.area] || 0) + 1;
    });
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
  }, [reports]);

  return (
    <div className="p-3 pb-24 max-w-2xl mx-auto space-y-4">
      {/* Report Form */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-slate-900">Report Drain / Monsoon Hazard</h2>
          <button
            type="button"
            onClick={onGoToMap}
            className="text-xs text-sky-600 font-semibold underline"
          >
            Pick on Map
          </button>
        </div>

        {pendingPin && (
          <div className="mb-3 px-3 py-2 bg-sky-50 border border-sky-200 rounded-lg text-xs text-sky-800 flex justify-between items-center">
            <span>
              📍 Pin selected: {pendingPin.lat.toFixed(4)}, {pendingPin.lng.toFixed(4)}
            </span>
            <button onClick={onClearPin} className="text-sky-600 font-bold">
              ✕
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Hazard Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-sm bg-white"
              >
                {HAZARD_TYPES.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.icon} {h.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Area</label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-sm bg-white"
              >
                {JABALPUR_AREAS.map((a) => (
                  <option key={a.id} value={a.name}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Details</label>
            <textarea
              rows="2"
              required
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Uncovered drain chamber near bus stop..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-semibold text-slate-600 cursor-pointer bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-lg">
              📷 {photo ? 'Photo attached ✓' : 'Attach Photo'}
              <input type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
            </label>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold rounded-lg shadow-sm"
            >
              Submit Report
            </button>
          </div>
        </form>
      </div>

      {/* Hazard Dashboard */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <h3 className="text-sm font-bold text-slate-800 mb-2">Hazard Dashboard</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
          {countsByType.map((c) => (
            <div key={c.id} className="bg-slate-50 rounded-lg p-2 border border-slate-100 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-700">
                {c.icon} {c.label}
              </span>
              <span className="text-sm font-bold text-slate-900">{c.count}</span>
            </div>
          ))}
        </div>
        <div className="text-xs text-slate-600">
          <span className="font-bold text-slate-800">Most reported areas: </span>
          {topAreas.map(([a, n]) => `${a} (${n})`).join(' • ')}
        </div>
      </div>

      {/* Newest Reports */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
          Newest Reports ({reports.length})
        </h3>
        {reports.map((r) => {
          const meta = HAZARD_TYPES.find((h) => h.id === r.type) || HAZARD_TYPES[0];
          return (
            <div
              key={r.id}
              className={`bg-white rounded-xl border p-3 shadow-sm ${
                r.resolved ? 'border-slate-200 opacity-65' : 'border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-bold" style={{ color: meta.color }}>
                    {meta.icon} {meta.label}
                  </span>
                  <span className="text-xs text-slate-400 mx-1.5">•</span>
                  <span className="text-xs font-semibold text-slate-700">{r.area}</span>
                </div>
                {r.resolved && (
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-full">
                    Resolved
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-800 mt-1">{r.note}</p>
              {r.photo && (
                <img src={r.photo} alt="hazard" className="mt-2 h-28 w-auto rounded-lg object-cover border" />
              )}
              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={() => onUpvote(r.id)}
                  className="px-2.5 py-1 bg-sky-50 hover:bg-sky-100 text-sky-700 rounded-lg text-xs font-semibold"
                >
                  👍 Me too ({r.upvotes})
                </button>
                {!r.resolved && (
                  <button
                    onClick={() => onResolve(r.id)}
                    className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg text-xs font-semibold"
                  >
                    ✓ Mark Resolved
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
