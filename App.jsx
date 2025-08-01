import { useState } from "react";

export default function App() {
  const [step, setStep] = useState(1);
  const [request, setRequest] = useState({ address: "", date: "", notes: "" });
  const [confirmation, setConfirmation] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 p-6 flex flex-col items-center">
      <h1 className="text-2xl font-bold text-center mb-6 text-blue-900">
        CleanConnect - Housekeeping Request Portal
      </h1>

      {step === 1 && (
        <div className="w-full max-w-md bg-white rounded shadow-xl p-6 space-y-4">
          <h2 className="text-xl font-semibold">1. Submit Cleaning Request</h2>
          <input
            className="w-full p-2 border rounded"
            placeholder="Property Address"
            value={request.address}
            onChange={(e) => setRequest({ ...request, address: e.target.value })}
          />
          <input
            className="w-full p-2 border rounded"
            type="date"
            value={request.date}
            onChange={(e) => setRequest({ ...request, date: e.target.value })}
          />
          <input
            className="w-full p-2 border rounded"
            placeholder="Special instructions (optional)"
            value={request.notes}
            onChange={(e) => setRequest({ ...request, notes: e.target.value })}
          />
          <button onClick={() => setStep(2)} className="w-full bg-blue-900 text-white py-2 rounded">
            Next: Find Cleaners
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="w-full max-w-md bg-white rounded shadow-xl p-6 space-y-4">
          <h2 className="text-xl font-semibold">2. Available Cleaners</h2>
          <div className="space-y-2">
            <div className="p-3 bg-slate-100 rounded">🏠 Island Clean Pros (5⭐)</div>
            <div className="p-3 bg-slate-100 rounded">🧼 Turnover Experts ACK (4.8⭐)</div>
            <div className="p-3 bg-slate-100 rounded">🧽 Harbor Housekeepers (4.7⭐)</div>
          </div>
          <button onClick={() => setConfirmation(true)} className="w-full bg-green-700 text-white py-2 rounded">
            Book First Available
          </button>
        </div>
      )}

      {confirmation && (
        <div className="mt-6 text-center text-green-700 font-semibold">
          ✅ Your cleaning request has been submitted! Confirmation will arrive by email.
        </div>
      )}
    </div>
  );
}