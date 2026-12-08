import React, { useEffect, useState, useMemo } from 'react';
import { MapContainer, TileLayer, Circle, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import {
  JABALPUR_CENTER,
  JABALPUR_AREAS,
  HAZARD_TYPES,
  getRiskInfo,
} from '../data/jabalpur';

function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function makeHazardIcon(color, icon) {
  return L.divIcon({
    className: '',
    html: `<div style="background:${color};width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.35);font-size:14px;">${icon}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

export default function StormMap({
  t,
  reports,
  onUpvote,
  onResolve,
  onSelectPinForReport,
}) {
  const [weather, setWeather] = useState(() => {
    try {
      const saved = localStorage.getItem('ms_weather');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [lastUpdated, setLastUpdated] = useState(() => localStorage.getItem('ms_weather_time') || '');
  const [demoStorm, setDemoStorm] = useState(false);
  const [whatIfRain, setWhatIfRain] = useState(null); // null = live/demo, number = slider 0-200
  const [radarFrames, setRadarFrames] = useState([]);
  const [radarHost, setRadarHost] = useState('https://tilecache.rainviewer.com');
  const [radarIdx, setRadarIdx] = useState(0);
  const [radarPlaying, setRadarPlaying] = useState(false);

  // Fetch Open-Meteo multi-location data
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const lats = JABALPUR_AREAS.map((a) => a.lat).join(',');
        const lngs = JABALPUR_AREAS.map((a) => a.lng).join(',');
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lngs}&hourly=precipitation,precipitation_probability&forecast_days=2&timezone=auto`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Weather fetch failed');
        const data = await res.json();
        const arr = Array.isArray(data) ? data : [data];
        const parsed = JABALPUR_AREAS.map((area, idx) => {
          const item = arr[idx] || arr[0];
          const prec = item?.hourly?.precipitation || [];
          const current = prec[0] ?? 0;
          const next24 = prec.slice(0, 24).reduce((s, v) => s + (v || 0), 0);
          return { id: area.id, current, next24: Number(next24.toFixed(1)) };
        });
        setWeather(parsed);
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setLastUpdated(now);
        localStorage.setItem('ms_weather', JSON.stringify(parsed));
        localStorage.setItem('ms_weather_time', now);
      } catch {
        // Silent fallback to cached weather
      }
    };
    fetchWeather();
    const timer = setInterval(fetchWeather, 10 * 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch RainViewer radar frames
  useEffect(() => {
    fetch('https://api.rainviewer.com/public/weather-maps.json')
      .then((r) => r.json())
      .then((d) => {
        if (d?.host) setRadarHost(d.host);
        const past = d?.radar?.past || [];
        const nowcast = d?.radar?.nowcast || [];
        const frames = [...past.slice(-6), ...nowcast.slice(0, 3)];
        if (frames.length) {
          setRadarFrames(frames);
          setRadarIdx(frames.length - 1);
        }
      })
      .catch(() => {
        // Silent fallback
      });
  }, []);

  useEffect(() => {
    if (!radarPlaying || radarFrames.length === 0) return;
    const id = setInterval(() => {
      setRadarIdx((i) => (i + 1) % radarFrames.length);
    }, 900);
    return () => clearInterval(id);
  }, [radarPlaying, radarFrames]);

  const areaStats = useMemo(() => {
    return JABALPUR_AREAS.map((area, idx) => {
      const w = weather?.find((x) => x.id === area.id);
      const baseCurrent = demoStorm ? 18.5 + (idx % 4) * 3.2 : w?.current ?? 0;
      const base24 = demoStorm ? 95 + (idx % 5) * 18 : w?.next24 ?? 0;
      const effective24 = whatIfRain !== null ? whatIfRain : base24;
      const score = effective24 * area.vuln;
      return {
        ...area,
        current: Number(baseCurrent.toFixed(1)),
        next24: Number(effective24.toFixed(1)),
        score: Number(score.toFixed(1)),
        risk: getRiskInfo(score),
      };
    });
  }, [weather, demoStorm, whatIfRain]);

  const avgCurrent = useMemo(() => {
    const sum = areaStats.reduce((s, a) => s + a.current, 0);
    return (sum / areaStats.length).toFixed(1);
  }, [areaStats]);

  const avg24h = useMemo(() => {
    const sum = areaStats.reduce((s, a) => s + a.next24, 0);
    return (sum / areaStats.length).toFixed(1);
  }, [areaStats]);

  const overallRisk = useMemo(() => {
    const maxScore = Math.max(...areaStats.map((a) => a.score));
    return getRiskInfo(maxScore);
  }, [areaStats]);

  const top5 = useMemo(() => {
    return [...areaStats].sort((a, b) => b.score - a.score).slice(0, 5);
  }, [areaStats]);

  const activeFrame = radarFrames[radarIdx];

  return (
    <div className="flex flex-col gap-3 pb-20">
      {/* Top Status Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-3 mx-3 mt-3">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${overallRisk.bg}`}>
              {t.riskLevel}: {overallRisk.label}
            </span>
            {demoStorm && (
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                {t.simulated}
              </span>
            )}
          </div>
          <button
            onClick={() => {
              setDemoStorm((d) => !d);
              setWhatIfRain(null);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
              demoStorm
                ? 'bg-amber-500 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            ⛈️ {t.demoStorm} {demoStorm ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-slate-50 rounded-lg p-2">
            <div className="text-[11px] text-slate-500">{t.currentRain}</div>
            <div className="text-base font-bold text-slate-900">{avgCurrent} mm/h</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-2">
            <div className="text-[11px] text-slate-500">{t.next24h}</div>
            <div className="text-base font-bold text-sky-700">{avg24h} mm</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-2">
            <div className="text-[11px] text-slate-500">{t.lastUpdated}</div>
            <div className="text-xs font-semibold text-slate-700 mt-1">{lastUpdated || 'Live'}</div>
          </div>
        </div>
      </div>

      {/* Full-width Map */}
      <div className="relative w-full h-[52vh] min-h-[340px] border-y border-slate-200">
        <MapContainer center={JABALPUR_CENTER} zoom={12} scrollWheelZoom={true}>
          <TileLayer
            attribution="&copy; OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {activeFrame && (
            <TileLayer
              url={`${radarHost}${activeFrame.path}/256/{z}/{x}/{y}/2/1_1.png`}
              opacity={0.55}
            />
          )}
          <MapClickHandler onMapClick={onSelectPinForReport} />

          {areaStats.map((area) => (
            <Circle
              key={area.id}
              center={[area.lat, area.lng]}
              radius={1100}
              pathOptions={{
                color: area.risk.color,
                fillColor: area.risk.color,
                fillOpacity: 0.28,
                weight: 1.5,
              }}
            >
              <Popup>
                <div className="text-xs">
                  <div className="font-bold text-sm">{area.name}</div>
                  <div>24h Rain: {area.next24} mm</div>
                  <div>Risk: <b>{area.risk.label}</b> (Score {area.score})</div>
                  <div className="text-slate-500 mt-1">{area.reason}</div>
                </div>
              </Popup>
            </Circle>
          ))}

          {reports.map((r) => {
            const meta = HAZARD_TYPES.find((h) => h.id === r.type) || HAZARD_TYPES[0];
            return (
              <Marker
                key={r.id}
                position={[r.lat, r.lng]}
                icon={makeHazardIcon(r.resolved ? '#64748b' : meta.color, meta.icon)}
              >
                <Popup>
                  <div className="text-xs max-w-[200px]">
                    <div className="font-bold">{meta.icon} {meta.label}</div>
                    <div className="text-slate-500">{r.area}</div>
                    <p className="my-1">{r.note}</p>
                    {r.photo && (
                      <img src={r.photo} alt="hazard" className="w-full h-24 object-cover rounded mb-1" />
                    )}
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        onClick={() => onUpvote(r.id)}
                        className="px-2 py-0.5 bg-sky-100 text-sky-800 rounded font-semibold"
                      >
                        👍 Me too ({r.upvotes})
                      </button>
                      {!r.resolved && (
                        <button
                          onClick={() => onResolve(r.id)}
                          className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-semibold"
                        >
                          ✓ Resolve
                        </button>
                      )}
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>

        {/* Radar Timeline Control */}
        {radarFrames.length > 0 && (
          <div className="absolute bottom-3 left-3 z-[400] bg-slate-900/90 text-white px-3 py-1.5 rounded-full flex items-center gap-2 text-xs shadow">
            <button
              onClick={() => setRadarPlaying((p) => !p)}
              className="font-bold text-sky-400"
            >
              {radarPlaying ? '⏸ Pause' : '▶ Radar'}
            </button>
            <span className="text-slate-300">
              {activeFrame
                ? new Date(activeFrame.time * 1000).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : ''}
            </span>
          </div>
        )}

        <div className="absolute top-3 right-3 z-[400] bg-white/95 px-2.5 py-1 rounded-lg text-[11px] font-medium text-slate-700 shadow border border-slate-200">
          Tap map to report hazard
        </div>
      </div>

      {/* What-If Slider + Top 5 Risky Areas */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mx-3">
        <div className="flex items-center justify-between mb-1">
          <label className="text-sm font-bold text-slate-800">
            🎛️ {t.whatIf}: <span className="text-sky-600">{whatIfRain ?? avg24h} mm</span>
          </label>
          {whatIfRain !== null && (
            <button
              onClick={() => setWhatIfRain(null)}
              className="text-xs text-sky-600 underline font-medium"
            >
              Reset to Live
            </button>
          )}
        </div>
        <input
          type="range"
          min="0"
          max="200"
          step="5"
          value={whatIfRain ?? Number(avg24h)}
          onChange={(e) => setWhatIfRain(Number(e.target.value))}
          className="w-full accent-sky-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mb-3">
          <span>0 mm (Dry)</span>
          <span>50 mm</span>
          <span>100 mm</span>
          <span>200 mm (Extreme)</span>
        </div>

        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          {t.top5}
        </h3>
        <div className="space-y-2">
          {top5.map((a) => (
            <div
              key={a.id}
              className="flex items-center justify-between bg-slate-50 rounded-lg px-3 py-2 border border-slate-100"
            >
              <div>
                <div className="text-sm font-semibold text-slate-800">{a.name}</div>
                <div className="text-[11px] text-slate-500">{a.reason}</div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${a.risk.bg}`}>
                {a.risk.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
