import React, { useState, useEffect } from 'react';
import { MenuItem, OrderRemovalRecord } from '../types';
import { OrderRemovalsModal } from './OrderRemovalsModal';

interface MenuAdminProps {
  menuItems: MenuItem[];
  orderRemovals: OrderRemovalRecord[];
  onToggleStock: (id: string) => void;
  onOpenAddItem: () => void;
  onDeleteItem: (id: string) => void;
  onMarkLowStock: (id: string, reason: string) => void;
  onClearLowStock: (id: string) => void;
  onAddOrderRemoval: (removal: Omit<OrderRemovalRecord, 'id' | 'timestamp'>) => void;
}

export const MenuAdmin: React.FC<MenuAdminProps> = ({
  menuItems,
  orderRemovals,
  onToggleStock,
  onOpenAddItem,
  onDeleteItem,
  onMarkLowStock,
  onClearLowStock,
  onAddOrderRemoval,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [publishedToast, setPublishedToast] = useState(false);

  // Safeguard Logic Config State
  const [timeWindowMinutes, setTimeWindowMinutes] = useState<number>(15);
  const [removalThreshold, setRemovalThreshold] = useState<number>(3);
  const [isRemovalsModalOpen, setIsRemovalsModalOpen] = useState(false);
  
  // Logic check execution state
  const [checkToast, setCheckToast] = useState<string | null>(null);
  const [lastCheckTime, setLastCheckTime] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'starters', label: 'Starters' },
    { id: 'mains', label: 'Main Course' },
    { id: 'steaks', label: 'Signature Steaks' },
    { id: 'seafood', label: 'Seafood' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'drinks', label: 'Wine & Cocktails' },
  ];

  // Logic check runner
  const handleRunLogicCheck = () => {
    // 1. Filter removals within active time window
    const recent = orderRemovals.filter((r) => r.timestampMinutesAgo <= timeWindowMinutes);

    // 2. Aggregate removal quantities by menuItemId or menuItemTitle
    const removalCountsMap: Record<string, { title: string; count: number }> = {};

    recent.forEach((rem) => {
      const key = rem.menuItemId;
      if (!removalCountsMap[key]) {
        removalCountsMap[key] = { title: rem.menuItemTitle, count: 0 };
      }
      removalCountsMap[key].count += rem.removedQuantity;
    });

    // 3. Identify items meeting threshold
    const flaggedTitles: string[] = [];
    Object.entries(removalCountsMap).forEach(([itemId, data]) => {
      if (data.count >= removalThreshold) {
        const item = menuItems.find((m) => m.id === itemId || m.title === data.title);
        if (item) {
          const reason = `${data.count} portions removed in last ${timeWindowMinutes}m`;
          onMarkLowStock(item.id, reason);
          flaggedTitles.push(item.title);
        }
      }
    });

    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLastCheckTime(nowStr);

    if (flaggedTitles.length > 0) {
      setCheckToast(`⚡ Automated Safeguard: ${flaggedTitles.length} item(s) (${flaggedTitles.join(', ')}) marked as 'Low Stock' due to high removal volume!`);
    } else {
      setCheckToast(`✅ Logic Check Executed: No items exceeded the ${removalThreshold} removal threshold in the last ${timeWindowMinutes} minutes.`);
    }

    setTimeout(() => {
      setCheckToast(null);
    }, 5000);
  };

  // Run initial logic check on load
  useEffect(() => {
    handleRunLogicCheck();
  }, []);

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handlePublish = () => {
    setPublishedToast(true);
    setTimeout(() => {
      setPublishedToast(false);
    }, 3000);
  };

  // Stats for Safeguard Banner
  const totalRecentRemovals = orderRemovals
    .filter((r) => r.timestampMinutesAgo <= timeWindowMinutes)
    .reduce((acc, curr) => acc + curr.removedQuantity, 0);

  const lowStockCount = menuItems.filter((m) => m.tag === 'Low Stock' || m.inStockCount <= 10).length;

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg text-2xl md:text-3xl font-bold text-[#191c1b]">
            Menu Administration & Inventory
          </h1>
          <p className="text-xs md:text-sm text-[#404944] mt-1">
            Real-time availability, order removal velocity checks, and QR sync.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search dishes... (⌘K)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white border border-[#bfc9c3] rounded-xl pl-9 pr-4 py-2 text-xs font-body-sm focus:outline-none focus:ring-1 focus:ring-[#003527]"
            />
            <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
              search
            </span>
          </div>

          <button
            onClick={onOpenAddItem}
            className="bg-[#003527] hover:bg-[#064e3b] text-white px-4 py-2 rounded-xl font-label-md text-xs md:text-sm transition-all flex items-center gap-2 shadow-sm whitespace-nowrap cursor-pointer font-bold"
          >
            <span className="material-symbols-outlined text-base">add</span>
            <span>Add Menu Item</span>
          </button>
        </div>
      </div>

      {/* AUTOMATED INVENTORY SAFEGUARD BANNER */}
      <div className="glass-card rounded-2xl p-5 border border-amber-200/80 bg-gradient-to-r from-amber-50/90 via-orange-50/50 to-white shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-600"></span>
              </span>
              <h3 className="font-headline-md text-base font-bold text-amber-950 flex items-center gap-1.5">
                <span>Automated Order Removal Safeguard</span>
              </h3>
              <span className="bg-amber-200/70 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Logic Active
              </span>
            </div>
            <p className="text-xs text-amber-900/90">
              Automatically flags dishes as <strong>'Low Stock'</strong> if they are removed from{' '}
              <strong>≥{removalThreshold} orders</strong> within a <strong>{timeWindowMinutes}-minute window</strong> due to high kitchen depletion or cancellations.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={handleRunLogicCheck}
              className="bg-amber-800 hover:bg-amber-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base">bolt</span>
              <span>Run Logic Check</span>
            </button>

            <button
              onClick={() => setIsRemovalsModalOpen(true)}
              className="bg-white border border-amber-300 text-amber-950 hover:bg-amber-100/50 text-xs font-bold px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base">history_toggle_off</span>
              <span>Removals Log & Simulator</span>
            </button>
          </div>
        </div>

        {/* Safeguard Configuration & Live Metrics */}
        <div className="pt-3 border-t border-amber-200/60 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-4 flex-wrap text-amber-950">
            <div className="flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-xl border border-amber-200/60">
              <span className="text-gray-500 font-bold">Rule Window:</span>
              <select
                value={timeWindowMinutes}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  setTimeWindowMinutes(val);
                }}
                className="bg-transparent font-bold text-amber-900 focus:outline-none cursor-pointer"
              >
                <option value={10}>10 Minutes</option>
                <option value={15}>15 Minutes</option>
                <option value={30}>30 Minutes</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-xl border border-amber-200/60">
              <span className="text-gray-500 font-bold">Min Threshold:</span>
              <select
                value={removalThreshold}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  setRemovalThreshold(val);
                }}
                className="bg-transparent font-bold text-amber-900 focus:outline-none cursor-pointer"
              >
                <option value={2}>≥ 2 Removals</option>
                <option value={3}>≥ 3 Removals</option>
                <option value={5}>≥ 5 Removals</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-gray-500">Active Window Removals:</span>
              <span className="font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-md">
                {totalRecentRemovals} portions
              </span>
            </div>
          </div>

          {lastCheckTime && (
            <span className="text-[11px] text-amber-800/80 italic">
              Last logic scan: {lastCheckTime}
            </span>
          )}
        </div>
      </div>

      {/* CATEGORY PILLS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-label-md whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? 'bg-[#003527] text-white font-bold shadow-sm'
                : 'bg-white border border-[#bfc9c3]/40 text-[#404944] hover:bg-gray-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* MENU ITEMS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredItems.map((item) => {
          const isLowStock = item.tag === 'Low Stock';
          const hasAutoReason = !!item.autoLowStockReason;

          return (
            <div
              key={item.id}
              className={`glass-card rounded-2xl p-4 border transition-all space-y-3 flex flex-col justify-between hover:shadow-md ${
                isLowStock
                  ? 'border-amber-300 bg-amber-50/20'
                  : 'border-[#E5E7EB] bg-white'
              }`}
            >
              <div>
                {/* Dish Image & Tag */}
                <div className="relative h-44 rounded-xl overflow-hidden mb-3 bg-gray-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full text-white shadow-sm ${
                        item.isAvailable ? 'bg-[#003527]' : 'bg-gray-600'
                      }`}
                    >
                      {item.isAvailable ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>

                  {item.tag && (
                    <div className="absolute top-2 left-2 flex items-center gap-1">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm backdrop-blur-md ${
                          isLowStock
                            ? 'bg-amber-500 text-white font-bold flex items-center gap-1'
                            : 'bg-white/90 text-[#191c1b]'
                        }`}
                      >
                        {isLowStock && <span className="material-symbols-outlined text-xs">warning</span>}
                        {item.tag}
                      </span>
                    </div>
                  )}
                </div>

                {/* Title & Price */}
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-headline-md text-base font-bold text-[#191c1b]">
                    {item.title}
                  </h3>
                  <span className="font-headline-md text-base font-bold text-[#003527]">
                    ₹{item.price.toFixed(2)}
                  </span>
                </div>

                {/* Description */}
                <p className="font-body-sm text-xs text-[#404944] mt-1.5 line-clamp-2">
                  {item.description}
                </p>

                {/* AUTOMATED LOW STOCK REASON ALERT BOX */}
                {isLowStock && hasAutoReason && (
                  <div className="mt-2.5 p-2.5 bg-amber-100/80 rounded-xl border border-amber-300/80 text-amber-950 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 text-amber-900">
                        <span className="material-symbols-outlined text-xs">bolt</span>
                        High Removal Velocity Flag
                      </span>
                      <button
                        onClick={() => onClearLowStock(item.id)}
                        className="text-[10px] text-amber-900 underline font-bold hover:text-amber-950"
                        title="Reset Tag"
                      >
                        Clear Flag
                      </button>
                    </div>
                    <p className="text-[11px] font-medium text-amber-900">
                      {item.autoLowStockReason}
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Admin Control Bar */}
              <div className="pt-3 border-t border-[#bfc9c3]/20 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 font-label-sm">In Stock:</span>
                  <span className={`font-bold ${isLowStock ? 'text-amber-800' : 'text-[#191c1b]'}`}>
                    {item.inStockCount} portions
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {isLowStock ? (
                    <button
                      onClick={() => onClearLowStock(item.id)}
                      className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-amber-200 text-amber-900 hover:bg-amber-300 transition-all flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-xs">check</span>
                      <span>Restock</span>
                    </button>
                  ) : null}

                  <button
                    onClick={() => onToggleStock(item.id)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-label-md transition-all ${
                      item.isAvailable
                        ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                        : 'bg-emerald-100 text-[#006c49] hover:bg-emerald-200'
                    }`}
                  >
                    {item.isAvailable ? 'Mark Out' : 'In Stock'}
                  </button>

                  <button
                    onClick={() => onDeleteItem(item.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">delete</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* BOTTOM BENTO SUMMARY & PUBLISH BAR */}
      <div className="glass-card rounded-2xl p-5 border border-[#E5E7EB] bg-white flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#f2f4f1] border border-[#bfc9c3]/30 flex items-center justify-center text-[#003527]">
            <span className="material-symbols-outlined text-2xl">qr_code_2</span>
          </div>
          <div>
            <h4 className="font-headline-md text-base font-bold text-[#191c1b]">
              Digital Menu Live Synchronization
            </h4>
            <p className="text-xs text-[#404944]">
              Changes publish instantly to all active table QR code menus and guest devices.
            </p>
          </div>
        </div>

        <button
          onClick={handlePublish}
          className="bg-[#003527] hover:bg-[#064e3b] active:scale-95 text-white font-label-md text-xs md:text-sm px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer font-bold"
        >
          <span className="material-symbols-outlined text-lg">sync</span>
          <span>Publish Menu Live</span>
        </button>
      </div>

      {/* ORDER REMOVALS & SAFEGUARD MODAL */}
      {isRemovalsModalOpen && (
        <OrderRemovalsModal
          menuItems={menuItems}
          orderRemovals={orderRemovals}
          timeWindowMinutes={timeWindowMinutes}
          removalThreshold={removalThreshold}
          onClose={() => setIsRemovalsModalOpen(false)}
          onAddRemoval={onAddOrderRemoval}
          onRunLogicCheck={handleRunLogicCheck}
        />
      )}

      {/* LOGIC CHECK TOAST NOTIFICATION */}
      {checkToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#191c1b] text-white px-5 py-3.5 rounded-xl shadow-2xl max-w-md flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 border border-amber-500/40">
          <span className="material-symbols-outlined text-2xl text-amber-400">bolt</span>
          <div>
            <p className="font-bold text-xs text-amber-300">Automated Safeguard Alert</p>
            <p className="text-[11px] opacity-90 leading-tight mt-0.5">{checkToast}</p>
          </div>
        </div>
      )}

      {/* PUBLISHED TOAST NOTIFICATION */}
      {publishedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#003527] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4">
          <span className="material-symbols-outlined text-xl text-[#6ffbbe]">check_circle</span>
          <div>
            <p className="font-bold text-xs">Menu Live Updated!</p>
            <p className="text-[11px] opacity-80">All table QR codes refreshed in 0.2s.</p>
          </div>
        </div>
      )}
    </div>
  );
};
