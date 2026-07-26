import React, { useState } from 'react';
import { KitchenOrder } from '../types';

interface KitchenDashboardProps {
  orders: KitchenOrder[];
  onUpdateStage: (id: string, newStage: 'cooking' | 'ready' | 'served') => void;
  onOpenNewOrder: () => void;
}

export const KitchenDashboard: React.FC<KitchenDashboardProps> = ({
  orders,
  onUpdateStage,
  onOpenNewOrder,
}) => {
  const [demoState, setDemoState] = useState<'live' | 'skeleton' | 'empty'>('live');

  const activeOrders = orders.filter((o) => o.stage !== 'served');

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header & Demo Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-headline-lg text-2xl md:text-3xl font-bold text-[#191c1b]">
              Live Kitchen Dashboard
            </h1>
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#006c49] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#006c49]" />
            </span>
          </div>
          <p className="text-xs md:text-sm text-[#404944] mt-1">
            Real-time ticket display and prep velocity monitoring.
          </p>
        </div>

        {/* Demo Switcher Controls */}
        <div className="flex items-center gap-2 bg-[#f2f4f1] p-1.5 rounded-xl border border-[#bfc9c3]/30">
          <span className="text-[11px] font-label-sm text-[#404944] px-2 font-semibold">
            Demo State:
          </span>
          <button
            onClick={() => setDemoState('live')}
            className={`px-3 py-1.5 rounded-lg text-xs font-label-sm transition-all ${
              demoState === 'live'
                ? 'bg-[#003527] text-white font-bold shadow-sm'
                : 'text-[#404944] hover:bg-white/60'
            }`}
          >
            Live Orders ({activeOrders.length})
          </button>
          <button
            onClick={() => setDemoState('skeleton')}
            className={`px-3 py-1.5 rounded-lg text-xs font-label-sm transition-all ${
              demoState === 'skeleton'
                ? 'bg-[#003527] text-white font-bold shadow-sm'
                : 'text-[#404944] hover:bg-white/60'
            }`}
          >
            Skeleton Loading
          </button>
          <button
            onClick={() => setDemoState('empty')}
            className={`px-3 py-1.5 rounded-lg text-xs font-label-sm transition-all ${
              demoState === 'empty'
                ? 'bg-[#003527] text-white font-bold shadow-sm'
                : 'text-[#404944] hover:bg-white/60'
            }`}
          >
            Empty State
          </button>
        </div>
      </div>

      {/* SKELETON LOADING VIEW */}
      {demoState === 'skeleton' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-5 border border-[#E5E7EB] space-y-4 relative overflow-hidden"
            >
              <div className="absolute inset-0 shimmer" />
              <div className="flex justify-between items-center">
                <div className="h-5 bg-gray-200 rounded w-24" />
                <div className="h-5 bg-gray-200 rounded-full w-16" />
              </div>
              <div className="h-6 bg-gray-200 rounded w-3/4" />
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-2/3" />
              </div>
              <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
                <div className="h-8 bg-gray-200 rounded-full w-20" />
                <div className="h-9 bg-gray-200 rounded-xl w-28" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* EMPTY STATE VIEW */}
      {demoState === 'empty' && (
        <div className="glass-card rounded-2xl p-12 text-center max-w-xl mx-auto space-y-4 border border-[#E5E7EB]">
          <div className="w-16 h-16 rounded-full bg-[#f2f4f1] text-[#003527] mx-auto flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl">check_circle</span>
          </div>
          <h3 className="font-headline-md text-xl font-bold text-[#191c1b]">
            Kitchen Queue Clear!
          </h3>
          <p className="font-body-sm text-sm text-[#404944]">
            All active tickets have been prepared and served. New orders placed from tables or guest mobile devices will appear here automatically.
          </p>
          <button
            onClick={onOpenNewOrder}
            className="inline-flex items-center gap-2 bg-[#003527] text-white px-5 py-2.5 rounded-xl font-label-md text-sm hover:bg-[#064e3b] transition-all"
          >
            <span className="material-symbols-outlined text-lg">add</span>
            <span>Create Test Order</span>
          </button>
        </div>
      )}

      {/* LIVE ORDERS GRID */}
      {demoState === 'live' && (
        <>
          {activeOrders.length === 0 ? (
            <div className="glass-card rounded-2xl p-12 text-center max-w-xl mx-auto space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#f2f4f1] text-[#003527] mx-auto flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">restaurant</span>
              </div>
              <h3 className="font-headline-md text-xl font-bold text-[#191c1b]">
                No Active Orders
              </h3>
              <p className="text-sm text-[#404944]">
                Create a new order to test the live prep workflow.
              </p>
              <button
                onClick={onOpenNewOrder}
                className="bg-[#003527] text-white px-5 py-2.5 rounded-xl font-label-md text-sm hover:opacity-90"
              >
                + New Order
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeOrders.map((order) => {
                const isCooking = order.stage === 'cooking';
                const isReady = order.stage === 'ready';

                return (
                  <div
                    key={order.id}
                    className={`glass-card rounded-2xl p-5 border transition-all relative flex flex-col justify-between ${
                      order.priority === 'urgent'
                        ? 'border-red-300 bg-red-50/20'
                        : 'border-[#E5E7EB]'
                    }`}
                  >
                    <div>
                      {/* Top Bar */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#003527] bg-[#e1e3e0] px-2 py-1 rounded-md">
                            {order.orderNum}
                          </span>
                          <span className="font-label-sm text-xs font-bold text-[#191c1b]">
                            {order.tableOrType}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {order.priority === 'urgent' && (
                            <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
                              Urgent
                            </span>
                          )}
                          <span className="text-xs text-[#404944] font-label-sm">
                            {order.timeAgo}
                          </span>
                        </div>
                      </div>

                      {/* Title & Details */}
                      <h3 className="font-headline-md text-lg font-bold text-[#191c1b]">
                        {order.title}
                      </h3>
                      <p className="font-body-sm text-xs text-[#404944] mt-1 line-clamp-2">
                        {order.details}
                      </p>

                      {/* Assigned Staff */}
                      {order.assignedChef && (
                        <div className="mt-3 flex items-center gap-2 text-xs text-[#003527] bg-[#f2f4f1] p-2 rounded-xl">
                          {order.chefAvatar ? (
                            <img
                              src={order.chefAvatar}
                              alt={order.assignedChef}
                              className="w-5 h-5 rounded-full object-cover"
                            />
                          ) : (
                            <span className="material-symbols-outlined text-sm">skillet</span>
                          )}
                          <span className="font-medium">{order.assignedChef}</span>
                          {order.timer && (
                            <span className="ml-auto font-mono text-[11px] font-bold text-[#006c49]">
                              ⏱ {order.timer}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Bottom Action */}
                    <div className="mt-5 pt-3 border-t border-[#bfc9c3]/20 flex items-center justify-between">
                      <span className="text-xs font-label-sm capitalize px-2.5 py-1 rounded-full bg-[#eceeeb] text-[#404944]">
                        Stage: {order.stage}
                      </span>

                      {order.stage === 'new' && (
                        <button
                          onClick={() => onUpdateStage(order.id, 'cooking')}
                          className="bg-[#003527] hover:bg-[#064e3b] text-white text-xs font-label-md px-4 py-2 rounded-xl transition-all flex items-center gap-1.5"
                        >
                          <span>Start Cooking</span>
                          <span className="material-symbols-outlined text-sm">play_arrow</span>
                        </button>
                      )}

                      {isCooking && (
                        <button
                          onClick={() => onUpdateStage(order.id, 'ready')}
                          className="bg-[#006c49] hover:bg-[#005237] text-white text-xs font-label-md px-4 py-2 rounded-xl transition-all flex items-center gap-1.5"
                        >
                          <span>Mark Ready</span>
                          <span className="material-symbols-outlined text-sm">check</span>
                        </button>
                      )}

                      {isReady && (
                        <button
                          onClick={() => onUpdateStage(order.id, 'served')}
                          className="bg-[#191c1b] hover:bg-black text-white text-xs font-label-md px-4 py-2 rounded-xl transition-all flex items-center gap-1.5"
                        >
                          <span>Mark Served</span>
                          <span className="material-symbols-outlined text-sm">done_all</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* PERFORMANCE METRICS FOOTER */}
      <div className="glass-card rounded-2xl p-5 border border-[#E5E7EB] bg-white grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="space-y-1">
          <p className="text-xs text-[#404944] font-label-sm">Avg Prep Velocity</p>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold font-headline-md text-[#003527]">12.4 min</span>
            <span className="text-[11px] text-[#006c49] font-bold">-1.2m vs target</span>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-xs text-[#404944] font-label-sm">Order Accuracy</p>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold font-headline-md text-[#191c1b]">99.2%</span>
            <span className="text-[11px] text-[#006c49] font-bold">+0.4%</span>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-xs text-[#404944] font-label-sm">Shift Manager</p>
          <div className="flex items-center gap-2 mt-0.5">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVz4Zekep_z2OwlZLvxKXRYIfHAy1VnfznHxBv1geK7oB2VBTAxpHA5pMgtjgUtbI8vJEAz8vA0rkHxTN4hRniJGNr-9GHYtS-F_p1GWVGdegKRODNhVhNJZo-IfLHa2EvCkZzrbYDZ5OrRvo7NGJUuLK7rGHMojVVUJR5vp8u-PBcY4EQsssdxF2ajepkdYfoNUlvqbW34oJlbkjlaGR_oGJRjdY3T09cGTsyNWl5E3sUIwlQODhKUweq5nGyrgyRvdn9k0gi6V8g"
              alt="Alex Chen"
              className="w-6 h-6 rounded-full object-cover"
            />
            <span className="text-sm font-bold text-[#191c1b]">Alex Chen</span>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-xs text-[#404944] font-label-sm">Kitchen Status</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="w-2 h-2 rounded-full bg-[#006c49]" />
            <span className="text-sm font-bold text-[#003527]">72°F · 45% Hum</span>
          </div>
        </div>
      </div>
    </div>
  );
};
