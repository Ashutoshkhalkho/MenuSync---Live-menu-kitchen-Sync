import React, { useState } from 'react';
import { RiskSignal } from '../types';

interface ExecutiveAnalyticsProps {
  riskSignals: RiskSignal[];
}

export const ExecutiveAnalytics: React.FC<ExecutiveAnalyticsProps> = ({ riskSignals }) => {
  const [timeRange, setTimeRange] = useState<'today' | '7days' | '30days'>('7days');
  const [showAuditLogs, setShowAuditLogs] = useState(false);

  const hourlyData = [
    { hour: '12 PM', occupancy: 40, revenue: 18500 },
    { hour: '1 PM', occupancy: 85, revenue: 42000 },
    { hour: '2 PM', occupancy: 60, revenue: 28500 },
    { hour: '5 PM', occupancy: 50, revenue: 24000 },
    { hour: '6 PM', occupancy: 95, revenue: 51000 },
    { hour: '7 PM', occupancy: 100, revenue: 63000 },
    { hour: '8 PM', occupancy: 90, revenue: 57000 },
    { hour: '9 PM', occupancy: 65, revenue: 31500 },
  ];

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg text-2xl md:text-3xl font-bold text-[#191c1b]">
            Executive Analytics & Intelligence
          </h1>
          <p className="text-xs md:text-sm text-[#404944] mt-1">
            Real-time revenue metrics, table velocity, and automated risk detection.
          </p>
        </div>

        {/* Time Selector */}
        <div className="flex bg-[#eceeeb] p-1 rounded-xl text-xs font-label-md">
          <button
            onClick={() => setTimeRange('today')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              timeRange === 'today'
                ? 'bg-white text-[#003527] font-bold shadow-sm'
                : 'text-[#404944]'
            }`}
          >
            Today
          </button>
          <button
            onClick={() => setTimeRange('7days')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              timeRange === '7days'
                ? 'bg-white text-[#003527] font-bold shadow-sm'
                : 'text-[#404944]'
            }`}
          >
            Last 7 Days
          </button>
          <button
            onClick={() => setTimeRange('30days')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              timeRange === '30days'
                ? 'bg-white text-[#003527] font-bold shadow-sm'
                : 'text-[#404944]'
            }`}
          >
            Last 30 Days
          </button>
        </div>
      </div>

      {/* KPI METRICS BENTO */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5 border border-[#E5E7EB] bg-white space-y-2">
          <span className="text-xs text-[#404944] font-label-sm">Gross Sales Volume</span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl md:text-3xl font-bold font-headline-md text-[#003527]">
              ₹3,15,500.00
            </span>
            <span className="text-xs text-[#006c49] font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
              +12.4%
            </span>
          </div>
          <p className="text-[11px] text-[#404944]">vs previous period</p>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-[#E5E7EB] bg-white space-y-2">
          <span className="text-xs text-[#404944] font-label-sm">Avg Table Velocity</span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl md:text-3xl font-bold font-headline-md text-[#191c1b]">
              42.5 min
            </span>
            <span className="text-xs text-[#006c49] font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
              -3.1m
            </span>
          </div>
          <p className="text-[11px] text-[#404944]">faster turnover rate</p>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-[#E5E7EB] bg-white space-y-2">
          <span className="text-xs text-[#404944] font-label-sm">Guest Satisfaction</span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl md:text-3xl font-bold font-headline-md text-[#191c1b]">
              4.9 / 5.0
            </span>
            <span className="text-xs text-[#006c49] font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
              98%
            </span>
          </div>
          <p className="text-[11px] text-[#404944]">based on 340 ratings</p>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-[#E5E7EB] bg-white space-y-2">
          <span className="text-xs text-[#404944] font-label-sm">Prep Waste Index</span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl md:text-3xl font-bold font-headline-md text-amber-800">
              2.1%
            </span>
            <span className="text-xs text-[#006c49] font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
              Optimal
            </span>
          </div>
          <p className="text-[11px] text-[#404944]">target &lt; 3.0%</p>
        </div>
      </div>

      {/* OCCUPANCY & REVENUE CHART + AUTOMATED RISK SIGNALS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CHART CONTAINER */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-[#E5E7EB] bg-white space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-headline-md text-lg font-bold text-[#191c1b]">
                Hourly Occupancy & Revenue Output
              </h3>
              <p className="text-xs text-[#404944]">
                Peak dining velocity observed between 6:00 PM and 8:00 PM
              </p>
            </div>
            <span className="text-xs font-bold text-[#003527] bg-[#f2f4f1] px-3 py-1 rounded-xl">
              Live Feed
            </span>
          </div>

          {/* Bar Chart Visualizer */}
          <div className="h-56 flex items-end justify-between gap-2 pt-6 pb-2 px-2 border-b border-[#bfc9c3]/20">
            {hourlyData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group relative">
                {/* Tooltip on hover */}
                <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-[#191c1b] text-white text-[10px] py-1 px-2 rounded pointer-events-none whitespace-nowrap z-10">
                  {d.hour}: ₹{d.revenue} ({d.occupancy}% full)
                </div>

                <div className="w-full bg-[#f2f4f1] rounded-t-lg h-40 flex items-end overflow-hidden p-1">
                  <div
                    style={{ height: `${d.occupancy}%` }}
                    className="w-full bg-[#003527] rounded-md transition-all duration-500 group-hover:bg-[#006c49]"
                  />
                </div>
                <span className="text-[11px] font-label-sm text-[#404944]">{d.hour}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center text-xs text-[#404944]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-[#003527]" />
              <span>Occupancy %</span>
            </div>
            <span>Peak capacity hit: 100% at 7:00 PM</span>
          </div>
        </div>

        {/* AUTOMATED RISK SIGNALS */}
        <div className="glass-card rounded-2xl p-6 border border-[#E5E7EB] bg-white space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-headline-md text-lg font-bold text-[#191c1b]">
                Automated Risk Signals
              </h3>
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            </div>
            <p className="text-xs text-[#404944] mb-4">
              AI operational telemetry and proactive inventory alerts.
            </p>

            <div className="space-y-3">
              {riskSignals.map((signal) => (
                <div
                  key={signal.id}
                  className="p-3.5 rounded-xl border border-gray-100 bg-[#f2f4f1] space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#191c1b]">{signal.title}</span>
                    <span
                      className={`text-[9px] text-white uppercase px-2 py-0.5 rounded-full font-bold ${signal.colorClass}`}
                    >
                      {signal.type}
                    </span>
                  </div>
                  <p className="text-xs text-[#404944]">{signal.description}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setShowAuditLogs(true)}
            className="w-full bg-[#191c1b] text-white text-xs font-label-md py-2.5 rounded-xl hover:bg-black transition-all flex items-center justify-center gap-2 mt-4"
          >
            <span className="material-symbols-outlined text-base">history</span>
            <span>View Complete Audit Log</span>
          </button>
        </div>
      </div>

      {/* AUDIT LOG MODAL */}
      {showAuditLogs && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-[#E5E7EB] space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-headline-md text-lg font-bold text-[#191c1b]">
                System Telemetry & Audit Logs
              </h3>
              <button
                onClick={() => setShowAuditLogs(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-3 max-h-60 overflow-y-auto text-xs text-[#404944] custom-scrollbar">
              <div className="p-2.5 bg-gray-50 rounded-lg">
                <span className="font-mono text-[10px] text-gray-400">19:42:01</span>
                <p className="font-bold text-[#191c1b] mt-0.5">Table 01 status set to Occupied</p>
                <p>Order #4021 assigned to Chef Marco</p>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-lg">
                <span className="font-mono text-[10px] text-gray-400">19:35:12</span>
                <p className="font-bold text-[#191c1b] mt-0.5">Stock Alert: Lobster Thermidor</p>
                <p>In-stock count decreased to 8 portions</p>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-lg">
                <span className="font-mono text-[10px] text-gray-400">19:20:00</span>
                <p className="font-bold text-[#191c1b] mt-0.5">Shift Manager Login</p>
                <p>Alex Chen authenticated successfully</p>
              </div>
            </div>

            <button
              onClick={() => setShowAuditLogs(false)}
              className="w-full py-2 text-xs font-label-md bg-[#003527] text-white rounded-xl"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
