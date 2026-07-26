import React, { useState } from 'react';
import { MenuItem, OrderRemovalRecord } from '../types';

interface OrderRemovalsModalProps {
  menuItems: MenuItem[];
  orderRemovals: OrderRemovalRecord[];
  timeWindowMinutes: number;
  removalThreshold: number;
  onClose: () => void;
  onAddRemoval: (removal: Omit<OrderRemovalRecord, 'id' | 'timestamp'>) => void;
  onRunLogicCheck: () => void;
}

export const OrderRemovalsModal: React.FC<OrderRemovalsModalProps> = ({
  menuItems,
  orderRemovals,
  timeWindowMinutes,
  removalThreshold,
  onClose,
  onAddRemoval,
  onRunLogicCheck,
}) => {
  const [activeTab, setActiveTab] = useState<'log' | 'simulate'>('simulate');
  
  // Simulation Form State
  const [selectedMenuItemId, setSelectedMenuItemId] = useState(menuItems[0]?.id || '');
  const [tableOrOrderNum, setTableOrOrderNum] = useState('Table 05');
  const [removedQuantity, setRemovedQuantity] = useState<number>(3);
  const [reason, setReason] = useState<OrderRemovalRecord['reason']>('Kitchen Out-of-Stock');

  const selectedDish = menuItems.find((m) => m.id === selectedMenuItemId) || menuItems[0];

  const handleSimulateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMenuItemId || !selectedDish) return;

    onAddRemoval({
      menuItemId: selectedMenuItemId,
      menuItemTitle: selectedDish.title,
      tableOrOrderNum,
      removedQuantity,
      reason,
      timestampMinutesAgo: 1,
    });

    onRunLogicCheck();
    setActiveTab('log');
  };

  const recentRemovals = orderRemovals.filter(
    (r) => r.timestampMinutesAgo <= timeWindowMinutes
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl border border-[#E5E7EB] space-y-5 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto custom-scrollbar">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-[#E5E7EB] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">history_toggle_off</span>
            </div>
            <div>
              <h3 className="font-headline-md text-lg font-bold text-[#191c1b]">
                Order Removals & Inventory Safeguard
              </h3>
              <p className="text-xs text-[#404944]">
                Log removals & trigger automated 'Low Stock' logic checks
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-all"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-gray-100 p-1 rounded-xl gap-1 text-xs">
          <button
            onClick={() => setActiveTab('simulate')}
            className={`flex-1 py-2 font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'simulate'
                ? 'bg-white text-[#003527] shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <span className="material-symbols-outlined text-sm">remove_shopping_cart</span>
            <span>Simulate Order Removal</span>
          </button>
          <button
            onClick={() => setActiveTab('log')}
            className={`flex-1 py-2 font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'log'
                ? 'bg-white text-[#003527] shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <span className="material-symbols-outlined text-sm">list_alt</span>
            <span>Removal Activity Log ({orderRemovals.length})</span>
          </button>
        </div>

        {/* TAB 1: SIMULATE REMOVAL */}
        {activeTab === 'simulate' && (
          <form onSubmit={handleSimulateSubmit} className="space-y-4 text-xs">
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 space-y-1">
              <p className="font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">bolt</span>
                Threshold Logic Tester
              </p>
              <p className="text-[11px] opacity-90">
                Removing <strong>≥{removalThreshold} portions</strong> of a dish within{' '}
                <strong>{timeWindowMinutes} minutes</strong> will trigger the automated logic check and mark the item as 'Low Stock'.
              </p>
            </div>

            <div>
              <label className="font-bold text-[#404944] block mb-1">
                Select Menu Item to Remove *
              </label>
              <select
                value={selectedMenuItemId}
                onChange={(e) => setSelectedMenuItemId(e.target.value)}
                required
                className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527] font-medium"
              >
                {menuItems.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title} (Stock: {m.inStockCount} | Current Tag: {m.tag || 'Normal'})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-[#404944] block mb-1">
                  Table / Ticket # *
                </label>
                <input
                  type="text"
                  value={tableOrOrderNum}
                  onChange={(e) => setTableOrOrderNum(e.target.value)}
                  placeholder="e.g. Table 05"
                  required
                  className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527]"
                />
              </div>

              <div>
                <label className="font-bold text-[#404944] block mb-1">
                  Removed Quantity *
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={removedQuantity}
                  onChange={(e) => setRemovedQuantity(parseInt(e.target.value, 10) || 1)}
                  required
                  className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527] font-bold"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-[#404944] block mb-1">
                Reason for Removal *
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value as OrderRemovalRecord['reason'])}
                className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527]"
              >
                <option value="Kitchen Out-of-Stock">Kitchen Out-of-Stock (Spoilage/Depletion)</option>
                <option value="Guest Modification">Guest Modification (Changed Mind)</option>
                <option value="Chef Rejection">Chef Rejection (Quality Issue)</option>
                <option value="Table Cancellation">Table Cancellation (Walk-out / No-show)</option>
              </select>
            </div>

            <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-xl font-medium hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-amber-700 text-white font-bold rounded-xl hover:bg-amber-800 transition-all flex items-center gap-1.5 shadow-sm"
              >
                <span className="material-symbols-outlined text-sm">published_with_changes</span>
                <span>Log Removal & Run Check</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: REMOVAL ACTIVITY LOG */}
        {activeTab === 'log' && (
          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center text-gray-500 text-[11px]">
              <span>Showing {orderRemovals.length} total recorded removals</span>
              <span className="font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                {recentRemovals.length} in last {timeWindowMinutes}m window
              </span>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto custom-scrollbar pr-1">
              {orderRemovals.length === 0 ? (
                <p className="text-gray-400 italic text-center py-6">No order removals logged yet.</p>
              ) : (
                orderRemovals.map((rem) => {
                  const isRecent = rem.timestampMinutesAgo <= timeWindowMinutes;
                  return (
                    <div
                      key={rem.id}
                      className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                        isRecent
                          ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                          : 'bg-gray-50 border-gray-200 text-gray-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm">{rem.menuItemTitle}</span>
                          <span className="bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded-md text-[10px]">
                            -{rem.removedQuantity} portions
                          </span>
                          {isRecent && (
                            <span className="bg-amber-200 text-amber-900 font-bold px-1.5 py-0.5 rounded text-[9px] uppercase">
                              Active Window
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] opacity-80 mt-0.5">
                          {rem.tableOrOrderNum} · Reason: {rem.reason}
                        </p>
                      </div>

                      <div className="text-right whitespace-nowrap">
                        <span className="text-[11px] font-bold block">{rem.timestampMinutesAgo}m ago</span>
                        <span className="text-[9px] opacity-60">
                          {new Date(rem.timestamp).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="pt-3 border-t border-[#E5E7EB] flex justify-between items-center">
              <button
                onClick={() => {
                  onRunLogicCheck();
                  onClose();
                }}
                className="px-4 py-2 bg-[#003527] text-white font-bold rounded-xl hover:bg-[#064e3b] transition-all flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">autorenew</span>
                <span>Re-run Logic Check</span>
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-xl font-medium hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
