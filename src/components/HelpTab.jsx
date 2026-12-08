import React, { useEffect, useState, useMemo } from 'react';
import { SHELTERS, JABALPUR_CENTER, haversineKm } from '../data/jabalpur';

export function SOSModal({ open, onClose }) {
  const [coords, setCoords] = useState(null);
  const [locError, setLocError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (!navigator.geolocation) {
      setLocError('Geolocation not supported');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocError('');
      },
      () => setLocError('Location permission denied — using Jabalpur center'),
      { enableHighAccuracy: true, timeout: 6000 }
    );
  }, [open]);

  if (!open) return null;

  const lat = coords?.lat ?? JABALPUR_CENTER[0];
  const lng = coords?.lng ?? JABALPUR_CENTER[1];
  const mapsLink = `https://maps.google.com/?q=${lat.toFixed(5)},${lng.toFixed(5)}`;
  const waText = encodeURIComponent(
    `🚨 SOS! I need monsoon/flood help in Jabalpur. My location: ${mapsLink}`
  );

  return (
    <div className="fixed inset-0 z-[1000] bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-extrabold text-red-600">🚨 Emergency SOS</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 font-bold text-lg">
            ✕
          </button>
        </div>

        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 mb-3 text-xs">
          <div className="font-semibold text-slate-700">Your Coordinates:</div>
          <div className="font-mono text-sm font-bold text-slate-900 mt-0.5">
            {lat.toFixed(5)}, {lng.toFixed(5)}
          </div>
          {locError && <div className="text-amber-600 mt-1">{locError}</div>}
        </div>

        <a
          href={`https://wa.me/?text=${waText}`}
          target="_blank"
          rel="noreferrer"
          className="block w-full text-center py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm mb-3"
        >
          📲 Share Location via WhatsApp
        </a>

        <div className="grid grid-cols-2 gap-2">
          <a href="tel:112" className="py-2.5 px-3 rounded-xl bg-red-600 text-white font-bold text-center text-sm">
            📞 112 Emergency
          </a>
          <a href="tel:108" className="py-2.5 px-3 rounded-xl bg-sky-600 text-white font-bold text-center text-sm">
            🚑 108 Ambulance
          </a>
          <a href="tel:101" className="py-2.5 px-3 rounded-xl bg-orange-600 text-white font-bold text-center text-sm">
            🚒 101 Fire
          </a>
          <a href="tel:1077" className="py-2.5 px-3 rounded-xl bg-slate-800 text-white font-bold text-center text-sm">
            🏛️ 1077 Disaster Ctrl
          </a>
        </div>
      </div>
    </div>
  );
}

export default function HelpTab({ onOpenSOS }) {
  const [userLoc, setUserLoc] = useState(null);

  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(
      (p) => setUserLoc({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => {}
    );
  }, []);

  const sortedShelters = useMemo(() => {
    const baseLat = userLoc?.lat ?? JABALPUR_CENTER[0];
    const baseLng = userLoc?.lng ?? JABALPUR_CENTER[1];
    return SHELTERS.map((s) => ({
      ...s,
      dist: haversineKm(baseLat, baseLng, s.lat, s.lng),
    })).sort((a, b) => a.dist - b.dist);
  }, [userLoc]);

  return (
    <div className="p-3 pb-24 max-w-2xl mx-auto space-y-4">
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-red-800">Need Immediate Rescue?</h2>
          <p className="text-xs text-red-700">Share your GPS location or call Jabalpur helplines.</p>
        </div>
        <button
          onClick={onOpenSOS}
          className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold rounded-xl text-sm shadow"
        >
          🚨 SOS
        </button>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2 px-1">
          <h3 className="text-sm font-bold text-slate-800">Nearest Shelters &amp; Hospitals</h3>
          <span className="text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded font-medium">
            Sample data, verify before real use
          </span>
        </div>

        <div className="space-y-2.5">
          {sortedShelters.map((s) => (
            <div key={s.id} className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-sm flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-sky-100 text-sky-800">
                    {s.type}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{s.dist.toFixed(1)} km away</span>
                </div>
                <div className="font-bold text-sm text-slate-900 mt-1">{s.name}</div>
                <div className="text-xs text-slate-500">
                  {s.area} • 📞 {s.phone}
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg"
              >
                Directions →
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
