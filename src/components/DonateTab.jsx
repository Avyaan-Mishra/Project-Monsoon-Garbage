import React, { useState, useMemo } from 'react';
import { DONATION_CAUSES, SEED_DONATIONS } from '../data/jabalpur';

export default function DonateTab() {
  const [donations, setDonations] = useState(() => {
    try {
      const saved = localStorage.getItem('ms_donations');
      return saved ? JSON.parse(saved) : SEED_DONATIONS;
    } catch {
      return SEED_DONATIONS;
    }
  });
  const [causeId, setCauseId] = useState(DONATION_CAUSES[0].id);
  const [amount, setAmount] = useState(500);
  const [customAmount, setCustomAmount] = useState('');
  const [name, setName] = useState('');
  const [step, setStep] = useState('form'); // form | upi | success
  const [loading, setLoading] = useState(false);
  const [lastReceipt, setLastReceipt] = useState(null);

  const finalAmount = customAmount ? Number(customAmount) : amount;

  const totalsByCause = useMemo(() => {
    const map = {};
    donations.forEach((d) => {
      map[d.causeId] = (map[d.causeId] || 0) + Number(d.amount);
    });
    return map;
  }, [donations]);

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => {
      const entry = {
        id: 'TXN' + Date.now().toString().slice(-6),
        causeId,
        amount: finalAmount,
        name: name.trim() || 'Anonymous',
        time: Date.now(),
      };
      const updated = [entry, ...donations];
      setDonations(updated);
      localStorage.setItem('ms_donations', JSON.stringify(updated));
      setLastReceipt(entry);
      setLoading(false);
      setStep('success');
    }, 2000);
  };

  return (
    <div className="p-3 pb-24 max-w-2xl mx-auto space-y-4">
      <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold px-3 py-2 rounded-xl text-center">
        ⚠️ Demo mode: no real payment is processed.
      </div>

      {/* Cause Progress */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
        <h2 className="text-base font-bold text-slate-900">Jabalpur Monsoon Relief Fund</h2>
        {DONATION_CAUSES.map((c) => {
          const raised = totalsByCause[c.id] || 0;
          const pct = Math.min(100, Math.round((raised / c.goal) * 100));
          return (
            <div key={c.id} className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-800">{c.name}</span>
                <span className="text-sky-700">₹{raised.toLocaleString()} / ₹{c.goal.toLocaleString()}</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-sky-600 rounded-full" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Donation Flow */}
      {step === 'form' && (
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-slate-800">Make a Simulated Contribution</h3>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Select Cause</label>
            <select
              value={causeId}
              onChange={(e) => setCauseId(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              {DONATION_CAUSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Amount (₹)</label>
            <div className="grid grid-cols-4 gap-2">
              {[100, 500, 1000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    setAmount(amt);
                    setCustomAmount('');
                  }}
                  className={`py-2 rounded-lg text-sm font-bold border ${
                    !customAmount && amount === amt
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  ₹{amt}
                </button>
              ))}
              <input
                type="number"
                placeholder="Custom"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="rounded-lg border border-slate-300 px-2 py-2 text-sm text-center"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Your Name (optional)</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Priya Sharma"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <button
            onClick={() => finalAmount > 0 && setStep('upi')}
            className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-sm"
          >
            Proceed to Donate ₹{finalAmount || 0}
          </button>
        </div>
      )}

      {step === 'upi' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm text-center space-y-3">
          <h3 className="text-base font-bold text-slate-900">Simulated UPI Payment</h3>
          <p className="text-xs text-slate-500">Scan fake QR or click Pay below</p>
          <div className="mx-auto w-36 h-36 bg-slate-100 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center text-xs font-mono text-slate-500">
            [ DEMO UPI QR ]
          </div>
          <div className="text-lg font-extrabold text-slate-900">₹{finalAmount}</div>
          <div className="flex gap-2">
            <button
              onClick={() => setStep('form')}
              className="flex-1 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            >
              Back
            </button>
            <button
              onClick={handlePay}
              disabled={loading}
              className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
            >
              {loading ? 'Processing...' : 'Pay Now'}
            </button>
          </div>
        </div>
      )}

      {step === 'success' && lastReceipt && (
        <div className="bg-white rounded-xl border border-emerald-200 p-5 shadow-sm text-center space-y-3">
          <div className="text-3xl">✅</div>
          <h3 className="text-base font-bold text-emerald-700">Thank You for Your Support!</h3>
          <div className="bg-slate-50 rounded-lg p-3 text-xs text-left space-y-1 border">
            <div><b>Receipt ID:</b> {lastReceipt.id}</div>
            <div><b>Donor:</b> {lastReceipt.name}</div>
            <div><b>Amount:</b> ₹{lastReceipt.amount}</div>
            <div><b>Status:</b> Simulated Demo Receipt</div>
          </div>
          <div className="flex gap-2 justify-center no-print">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold"
            >
              🖨️ Print Receipt
            </button>
            <button
              onClick={() => setStep('form')}
              className="px-4 py-2 bg-sky-600 text-white rounded-lg text-xs font-bold"
            >
              Donate Again
            </button>
          </div>
        </div>
      )}

      {/* Recent Donors */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Recent Donors</h3>
        <div className="space-y-1.5">
          {donations.slice(0, 6).map((d) => (
            <div key={d.id} className="flex justify-between text-xs py-1 border-b border-slate-100 last:border-0">
              <span className="font-semibold text-slate-800">{d.name}</span>
              <span className="font-bold text-emerald-700">₹{d.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
