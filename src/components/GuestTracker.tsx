import React, { useState } from 'react';

interface GuestTrackerProps {
  onBackToMenu: () => void;
}

export const GuestTracker: React.FC<GuestTrackerProps> = ({ onBackToMenu }) => {
  const [step, setStep] = useState<number>(2); // 1 = Received, 2 = Preparing, 3 = Ready

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6">
      {/* Top Bar */}
      <div className="flex justify-between items-center">
        <button
          onClick={onBackToMenu}
          className="flex items-center gap-2 text-xs font-label-md text-[#003527] hover:underline cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          <span>Back to Menu</span>
        </button>

        <span className="bg-[#e1e3e0] text-[#003527] font-mono text-xs font-bold px-3 py-1 rounded-full">
          Order #MS-9283
        </span>
      </div>

      {/* TIMELINE STATUS CARD */}
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-[#E5E7EB] bg-white space-y-6 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#bfc9c3]/30 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#006c49] animate-ping" />
              <h1 className="font-headline-lg text-xl md:text-2xl font-bold text-[#191c1b]">
                {step === 1 && 'Order Received'}
                {step === 2 && 'Preparing in Kitchen'}
                {step === 3 && 'Order Ready for Pickup / Table!'}
              </h1>
            </div>
            <p className="text-xs text-[#404944] mt-1">
              Estimated prep completion: <span className="font-bold text-[#003527]">8 minutes</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setStep((s) => (s > 1 ? s - 1 : 1))}
              className="px-3 py-1 bg-gray-100 text-xs rounded-lg hover:bg-gray-200"
            >
              ← Prev Step
            </button>
            <button
              onClick={() => setStep((s) => (s < 3 ? s + 1 : 3))}
              className="px-3 py-1 bg-[#003527] text-white text-xs rounded-lg hover:bg-[#064e3b]"
            >
              Simulate Progress →
            </button>
          </div>
        </div>

        {/* PROGRESS STEPPER */}
        <div className="relative pt-4">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#f2f4f1] -translate-y-1/2 z-0" />
          <div
            style={{
              width: step === 1 ? '10%' : step === 2 ? '50%' : '100%',
            }}
            className="absolute top-1/2 left-0 h-1 bg-[#003527] -translate-y-1/2 z-0 transition-all duration-500"
          />

          <div className="relative z-10 flex justify-between">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center space-y-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                  step >= 1 ? 'bg-[#003527] text-white' : 'bg-[#f2f4f1] text-[#404944]'
                }`}
              >
                1
              </div>
              <span className="text-xs font-bold text-[#191c1b]">Confirmed</span>
              <span className="text-[10px] text-gray-400">19:40 PM</span>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center space-y-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                  step >= 2 ? 'bg-[#003527] text-white' : 'bg-[#f2f4f1] text-[#404944]'
                }`}
              >
                2
              </div>
              <span className="text-xs font-bold text-[#191c1b]">Preparing</span>
              <span className="text-[10px] text-gray-400">Chef Marco</span>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center space-y-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                  step >= 3 ? 'bg-[#003527] text-white' : 'bg-[#f2f4f1] text-[#404944]'
                }`}
              >
                3
              </div>
              <span className="text-xs font-bold text-[#191c1b]">Ready</span>
              <span className="text-[10px] text-gray-400">Table 12</span>
            </div>
          </div>
        </div>
      </div>

      {/* MAP & ORDER BREAKDOWN GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Map Graphic */}
        <div className="glass-card rounded-2xl p-5 border border-[#E5E7EB] bg-white space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="font-headline-md text-base font-bold text-[#191c1b]">
              Location & Pickup
            </h3>
            <span className="text-xs font-bold text-[#003527] bg-[#f2f4f1] px-2.5 py-1 rounded-full">
              0.8 miles away
            </span>
          </div>

          <div className="h-44 rounded-xl overflow-hidden relative border border-gray-100">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnbhpsJz2Hgd5gFfwTeFtFB4DoohJWGUf-ptZi2lyG33oJBYrhMwbNRAFhJ-i--FNBKbj79FlmVAjMU5TqshcgDl8lGtgtfQBY7oqR05K4YkA5W7HZRxzv8qmjGkFTXEBNRCfGjKUFcISSj38KopxtYXrZJMMwrwrg2eQ1jv4a3OgJyfKF6v_FsXXD4CR1gUWO2dfvIHfbT3avdH-Jn0BqD6YoBsRSaokPUwXO7a8NfYFFqDvMxzfNL5VvIemZjIDjkIspkgK_HEKi"
              alt="Live Map"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3 text-white text-xs">
              <div>
                <p className="font-bold">Downtown Bistro</p>
                <p className="opacity-80 text-[11px]">450 Grand Avenue, Suite 100</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => alert('Opening maps navigation...')}
            className="w-full bg-[#f2f4f1] hover:bg-gray-200 text-[#003527] text-xs font-label-md py-2.5 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-base">directions</span>
            <span>Get Directions</span>
          </button>
        </div>

        {/* Order Items Summary */}
        <div className="glass-card rounded-2xl p-5 border border-[#E5E7EB] bg-white space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-headline-md text-base font-bold text-[#191c1b] border-b pb-2">
              Order Receipt Items
            </h3>

            <div className="space-y-3 mt-3 text-xs">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-bold text-[#191c1b]">1× The Heritage Wagyu Burger</p>
                  <p className="text-[11px] text-[#404944]">Medium rare, extra truffle aioli</p>
                </div>
                <span className="font-bold text-[#003527]">₹780.00</span>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <p className="font-bold text-[#191c1b]">1× Botanical Garden Cocktail</p>
                  <p className="text-[11px] text-[#404944]">Small-batch gin, rosemary smoke</p>
                </div>
                <span className="font-bold text-[#003527]">₹650.00</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#bfc9c3]/30 space-y-2">
            <div className="flex justify-between text-xs font-bold text-[#191c1b]">
              <span>Total Paid (UPI / Card)</span>
              <span className="text-[#003527]">₹1,573.00</span>
            </div>

            <button
              onClick={() => alert('Server notified! A waiter will stop by Table 12 shortly.')}
              className="w-full bg-[#003527] text-white text-xs font-label-md py-2.5 rounded-xl hover:bg-[#064e3b] transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">support_agent</span>
              <span>Call Table Server</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
