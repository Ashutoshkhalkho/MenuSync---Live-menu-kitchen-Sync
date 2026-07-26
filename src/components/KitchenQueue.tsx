import React, { useState } from 'react';
import { KitchenOrder, KitchenStage } from '../types';

interface KitchenQueueProps {
  orders: KitchenOrder[];
  onUpdateStage: (id: string, stage: KitchenStage) => void;
  onOpenNewOrder: () => void;
}

export const KitchenQueue: React.FC<KitchenQueueProps> = ({
  orders,
  onUpdateStage,
  onOpenNewOrder,
}) => {
  const [selectedOrder, setSelectedOrder] = useState<KitchenOrder | null>(null);

  const columns: { id: KitchenStage; label: string; icon: string; color: string }[] = [
    { id: 'new', label: 'New Orders', icon: 'receipt_long', color: 'bg-amber-500' },
    { id: 'cooking', label: 'In Prep / Cooking', icon: 'skillet', color: 'bg-emerald-600' },
    { id: 'ready', label: 'Ready for Pickup', icon: 'notifications_active', color: 'bg-blue-600' },
    { id: 'served', label: 'Served History', icon: 'task_alt', color: 'bg-gray-400' },
  ];

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg text-2xl md:text-3xl font-bold text-[#191c1b]">
            Kitchen Queue Board
          </h1>
          <p className="text-xs md:text-sm text-[#404944] mt-1">
            Kanban tickets management. Advance orders through active prep stages.
          </p>
        </div>

        <button
          onClick={onOpenNewOrder}
          className="bg-[#003527] hover:bg-[#064e3b] text-white px-4 py-2.5 rounded-xl font-label-md text-sm transition-all flex items-center justify-center gap-2 shadow-sm"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          <span>New Quick Ticket</span>
        </button>
      </div>

      {/* KANBAN BOARD COLUMNS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
        {columns.map((col) => {
          const colOrders = orders.filter((o) => o.stage === col.id);

          return (
            <div
              key={col.id}
              className="bg-[#f2f4f1] rounded-2xl p-4 border border-[#bfc9c3]/30 min-h-[500px] flex flex-col"
            >
              {/* Column Title */}
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#bfc9c3]/30">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${col.color}`} />
                  <span className="font-label-md text-sm font-bold text-[#191c1b]">
                    {col.label}
                  </span>
                </div>
                <span className="bg-[#003527] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {colOrders.length}
                </span>
              </div>

              {/* Tickets List */}
              <div className="space-y-3 flex-1 overflow-y-auto max-h-[calc(100vh-280px)] custom-scrollbar pr-1">
                {colOrders.length === 0 ? (
                  <div className="text-center py-12 text-[#404944]/60 text-xs italic">
                    No tickets in {col.label.toLowerCase()}
                  </div>
                ) : (
                  colOrders.map((order) => (
                    <div
                      key={order.id}
                      onClick={() => setSelectedOrder(order)}
                      className={`glass-card rounded-xl p-4 bg-white border cursor-pointer hover:shadow-md transition-all relative ${
                        order.priority === 'urgent'
                          ? 'border-red-400 bg-red-50/10'
                          : 'border-[#E5E7EB]'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <span className="font-mono text-xs font-bold bg-[#e1e3e0] text-[#003527] px-2 py-0.5 rounded">
                          {order.orderNum}
                        </span>
                        <span className="text-[11px] font-bold text-[#191c1b]">
                          {order.tableOrType}
                        </span>
                      </div>

                      <h4 className="font-headline-md font-bold text-sm text-[#191c1b] mt-2">
                        {order.title}
                      </h4>
                      <p className="text-xs text-[#404944] mt-1 line-clamp-2">
                        {order.details}
                      </p>

                      {order.priority === 'urgent' && (
                        <span className="inline-block mt-2 bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          ⚠️ URGENT
                        </span>
                      )}

                      {/* Advance Stage Buttons */}
                      <div className="mt-3 pt-2 border-t border-[#bfc9c3]/20 flex items-center justify-between text-xs">
                        <span className="text-[11px] text-[#404944]">{order.timeAgo}</span>

                        <div className="flex items-center gap-1">
                          {col.id === 'new' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onUpdateStage(order.id, 'cooking');
                              }}
                              className="bg-[#003527] text-white text-[11px] px-2.5 py-1 rounded-lg hover:opacity-90 font-medium"
                            >
                              Cook →
                            </button>
                          )}
                          {col.id === 'cooking' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onUpdateStage(order.id, 'ready');
                              }}
                              className="bg-[#006c49] text-white text-[11px] px-2.5 py-1 rounded-lg hover:opacity-90 font-medium"
                            >
                              Ready →
                            </button>
                          )}
                          {col.id === 'ready' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onUpdateStage(order.id, 'served');
                              }}
                              className="bg-[#191c1b] text-white text-[11px] px-2.5 py-1 rounded-lg hover:opacity-90 font-medium"
                            >
                              Serve →
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ORDER INSPECTION MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-[#E5E7EB] space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-start border-b border-[#bfc9c3]/30 pb-3">
              <div>
                <span className="font-mono text-xs font-bold text-[#003527] bg-[#e1e3e0] px-2 py-0.5 rounded">
                  Ticket {selectedOrder.orderNum}
                </span>
                <h3 className="font-headline-md text-xl font-bold text-[#191c1b] mt-1">
                  {selectedOrder.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-[#404944]">Destination:</span>
                <span className="font-bold text-[#191c1b]">{selectedOrder.tableOrType}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-[#404944]">Time Elapsed:</span>
                <span className="font-bold text-[#191c1b]">{selectedOrder.timeAgo}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-[#404944]">Current Stage:</span>
                <span className="font-bold capitalize text-[#003527]">{selectedOrder.stage}</span>
              </div>

              <div>
                <span className="text-xs text-[#404944] font-bold block mb-1">
                  Special Instructions / Notes:
                </span>
                <div className="p-3 bg-[#f2f4f1] rounded-xl text-xs text-[#191c1b]">
                  {selectedOrder.details}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#bfc9c3]/30 flex justify-end gap-2">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 text-xs font-label-md rounded-xl border border-gray-300 hover:bg-gray-50"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const nextStageMap: Record<KitchenStage, KitchenStage> = {
                    new: 'cooking',
                    cooking: 'ready',
                    ready: 'served',
                    served: 'served',
                  };
                  onUpdateStage(selectedOrder.id, nextStageMap[selectedOrder.stage]);
                  setSelectedOrder(null);
                }}
                className="px-4 py-2 text-xs font-label-md bg-[#003527] text-white rounded-xl hover:bg-[#064e3b]"
              >
                Advance Ticket Stage
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
