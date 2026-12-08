import React, { useState, useEffect } from 'react';
import StormMap from './components/StormMap';
import ReportTab from './components/ReportTab';
import HelpTab, { SOSModal } from './components/HelpTab';
import DonateTab from './components/DonateTab';
import PrepareTab from './components/PrepareTab';
import { SEED_REPORTS, TRANSLATIONS } from './data/jabalpur';

export default function App() {
  const [tab, setTab] = useState('map');
  const [lang, setLang] = useState(() => localStorage.getItem('ms_lang') || 'en');
  const [online, setOnline] = useState(navigator.onLine);
  const [showAbout, setShowAbout] = useState(false);
  const [showSOS, setShowSOS] = useState(false);
  const [pendingPin, setPendingPin] = useState(null);

  const [reports, setReports] = useState(() => {
    try {
      const saved = localStorage.getItem('ms_reports');
      return saved ? JSON.parse(saved) : SEED_REPORTS;
    } catch {
      return SEED_REPORTS;
    }
  });

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  const toggleLang = () => {
    const next = lang === 'en' ? 'hi' : 'en';
    setLang(next);
    localStorage.setItem('ms_lang', next);
  };

  const saveReports = (next) => {
    setReports(next);
    localStorage.setItem('ms_reports', JSON.stringify(next));
  };

  const handleAddReport = (r) => {
    saveReports([r, ...reports]);
  };

  const handleUpvote = (id) => {
    saveReports(reports.map((r) => (r.id === id ? { ...r, upvotes: r.upvotes + 1 } : r)));
  };

  const handleResolve = (id) => {
    saveReports(reports.map((r) => (r.id === id ? { ...r, resolved: true } : r)));
  };

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const tabs = [
    { id: 'map', label: t.tabMap, icon: '🗺️' },
    { id: 'report', label: t.tabReport, icon: '⚠️' },
    { id: 'help', label: t.tabHelp, icon: '🏥' },
    { id: 'donate', label: t.tabDonate, icon: '🤝' },
    { id: 'prepare', label: t.tabPrepare, icon: '📋' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Dark Navy Header */}
      <header className="bg-slate-900 text-white px-4 py-3 sticky top-0 z-[500] shadow-md no-print">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
          <div>
            <h1 className="text-base sm:text-lg font-extrabold tracking-tight flex items-center gap-1.5">
              <span>🛡️</span> {t.appTitle}
            </h1>
            <p className="text-[11px] text-sky-300">{t.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLang}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold border border-slate-700"
            >
              {lang === 'en' ? 'हिं' : 'EN'}
            </button>
            <button
              onClick={() => setShowAbout(true)}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold border border-slate-700"
            >
              {t.about}
            </button>
          </div>
        </div>
        {!online && (
          <div className="mt-2 bg-amber-500 text-slate-950 text-xs font-bold text-center py-1 rounded">
            📡 {t.offline}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {tab === 'map' && (
          <StormMap
            t={t}
            reports={reports}
            onUpvote={handleUpvote}
            onResolve={handleResolve}
            onSelectPinForReport={(latlng) => {
              setPendingPin(latlng);
              setTab('report');
            }}
          />
        )}
        {tab === 'report' && (
          <ReportTab
            reports={reports}
            pendingPin={pendingPin}
            onClearPin={() => setPendingPin(null)}
            onAddReport={handleAddReport}
            onUpvote={handleUpvote}
            onResolve={handleResolve}
            onGoToMap={() => setTab('map')}
          />
        )}
        {tab === 'help' && <HelpTab onOpenSOS={() => setShowSOS(true)} />}
        {tab === 'donate' && <DonateTab />}
        {tab === 'prepare' && <PrepareTab />}
      </main>

      {/* Footer */}
      <footer className="text-center text-[11px] text-slate-500 py-4 pb-20 px-4 border-t border-slate-200 bg-white no-print">
        Built for Jabalpur Hackathon. Sample vulnerability &amp; shelter data is illustrative.
      </footer>

      {/* Fixed Red SOS Button */}
      <button
        onClick={() => setShowSOS(true)}
        className="fixed bottom-20 right-4 z-[600] bg-red-600 hover:bg-red-700 text-white font-extrabold px-4 py-3 rounded-full shadow-lg border-2 border-white flex items-center gap-1.5 text-sm no-print"
        aria-label="Emergency SOS"
      >
        🚨 {t.sos}
      </button>

      {/* Mobile Bottom Tab Bar */}
      <nav className="fixed bottom-0 inset-x-0 z-[500] bg-white border-t border-slate-200 flex justify-around py-1.5 shadow-lg no-print">
        {tabs.map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={`flex flex-col items-center px-3 py-1 rounded-lg text-xs font-semibold transition ${
              tab === item.id ? 'text-sky-600' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <span className="text-lg leading-none mb-0.5">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* About Modal */}
      {showAbout && (
        <div className="fixed inset-0 z-[1000] bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-xl space-y-3">
            <div className="flex justify-between items-center">
              <h2 className="text-base font-extrabold text-slate-900">About Project Monsoon Shield</h2>
              <button onClick={() => setShowAbout(false)} className="text-slate-400 font-bold">✕</button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Municipal documents identify drainage challenges in Jabalpur, and reports have highlighted uncovered drainage chambers becoming hazardous during the monsoon.
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Project Monsoon Shield combines live Open-Meteo rainfall &amp; RainViewer radar, a "What-If" flood risk simulator, crowdsourced drain/manhole hazard reporting, one-tap SOS &amp; shelter finder, and offline-ready preparedness checklists.
            </p>
            <button
              onClick={() => setShowAbout(false)}
              className="w-full py-2 bg-slate-900 text-white rounded-xl text-xs font-bold"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <SOSModal open={showSOS} onClose={() => setShowSOS(false)} />
    </div>
  );
}
