import React, { useState } from 'react';
import { MenuItem } from '../types';

interface NewOrderModalProps {
  menuItems: MenuItem[];
  onClose: () => void;
  onCreateOrder: (tableOrType: string, title: string, details: string, priority: 'normal' | 'urgent') => void;
}

export const NewOrderModal: React.FC<NewOrderModalProps> = ({
  menuItems,
  onClose,
  onCreateOrder,
}) => {
  const [destination, setDestination] = useState('Table 5');
  const [selectedDish, setSelectedDish] = useState(menuItems[0]?.title || 'Signature Wagyu Fillet');
  const [details, setDetails] = useState('');
  const [priority, setPriority] = useState<'normal' | 'urgent'>('normal');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateOrder(destination, selectedDish, details || 'Standard preparation.', priority);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-[#E5E7EB] space-y-4 animate-in fade-in zoom-in-95">
        <div className="flex justify-between items-center border-b pb-3">
          <h3 className="font-headline-md text-lg font-bold text-[#191c1b]">
            Create New Kitchen Ticket
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-[#404944] block mb-1">
              Destination / Table:
            </label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Table 4, Takeout, Bar 2"
              required
              className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527]"
            />
          </div>

          <div>
            <label className="font-bold text-[#404944] block mb-1">Select Main Item:</label>
            <select
              value={selectedDish}
              onChange={(e) => setSelectedDish(e.target.value)}
              className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527]"
            >
              {menuItems.map((m) => (
                <option key={m.id} value={m.title}>
                  {m.title} (₹{m.price.toFixed(2)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-bold text-[#404944] block mb-1">
              Custom Prep Notes / Allergies:
            </label>
            <textarea
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="e.g. Medium rare, no onions, gluten free..."
              className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#003527]"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="font-bold text-[#404944]">Priority:</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPriority('normal')}
                className={`px-3 py-1 rounded-lg border ${
                  priority === 'normal'
                    ? 'bg-[#003527] text-white border-[#003527]'
                    : 'bg-gray-50 text-gray-700'
                }`}
              >
                Normal
              </button>
              <button
                type="button"
                onClick={() => setPriority('urgent')}
                className={`px-3 py-1 rounded-lg border ${
                  priority === 'urgent'
                    ? 'bg-red-600 text-white border-red-600'
                    : 'bg-gray-50 text-gray-700'
                }`}
              >
                Urgent ⚠️
              </button>
            </div>
          </div>

          <div className="pt-3 border-t flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-xl hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#003527] text-white font-bold rounded-xl hover:bg-[#064e3b]"
            >
              Dispatch Ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
