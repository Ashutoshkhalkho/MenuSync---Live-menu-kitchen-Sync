import React, { useState } from 'react';
import { TableItem, Reservation } from '../types';

interface ReserveTableModalProps {
  tables: TableItem[];
  preselectedTableId?: string;
  onClose: () => void;
  onReserveTable: (
    reservation: Omit<Reservation, 'id' | 'createdAt' | 'status'>
  ) => void;
}

export const ReserveTableModal: React.FC<ReserveTableModalProps> = ({
  tables,
  preselectedTableId,
  onClose,
  onReserveTable,
}) => {
  const initialTable = tables.find((t) => t.id === preselectedTableId) || tables[0];
  const [tableId, setTableId] = useState(initialTable ? initialTable.id : '');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [partySize, setPartySize] = useState<number>(initialTable ? Math.min(2, initialTable.capacity) : 2);
  const [date, setDate] = useState('2026-07-26');
  const [time, setTime] = useState('20:00');
  const [specialNotes, setSpecialNotes] = useState('');

  const selectedTable = tables.find((t) => t.id === tableId) || initialTable;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim() || !tableId) return;

    onReserveTable({
      tableId,
      tableName: selectedTable ? selectedTable.name : 'Table',
      guestName: guestName.trim(),
      guestPhone: guestPhone.trim(),
      guestEmail: guestEmail.trim() || undefined,
      partySize,
      date,
      time,
      specialNotes: specialNotes.trim() || undefined,
    });

    onClose();
  };

  const isOverCapacity = selectedTable && partySize > selectedTable.capacity;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-[#E5E7EB] space-y-5 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto custom-scrollbar">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-[#E5E7EB] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#003527] flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">event_seat</span>
            </div>
            <div>
              <h3 className="font-headline-md text-lg font-bold text-[#191c1b]">
                Reserve Table
              </h3>
              <p className="text-xs text-[#404944]">
                Schedule future booking & guest contact info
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Table & Party Size Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-[#404944] block mb-1">
                Select Table *
              </label>
              <select
                value={tableId}
                onChange={(e) => {
                  const id = e.target.value;
                  setTableId(id);
                  const tbl = tables.find((t) => t.id === id);
                  if (tbl && partySize > tbl.capacity) {
                    setPartySize(tbl.capacity);
                  }
                }}
                required
                className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527] font-medium"
              >
                {tables.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.section === 'patio' ? 'Patio' : 'Main'}) — Seats {t.capacity} [{t.status}]
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-bold text-[#404944] block mb-1">
                Party Size *
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={partySize}
                  onChange={(e) => setPartySize(parseInt(e.target.value, 10) || 1)}
                  required
                  className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527] font-medium"
                />
              </div>
              {isOverCapacity && (
                <p className="text-[11px] text-amber-700 font-medium mt-1">
                  ⚠️ Party size exceeds table capacity ({selectedTable.capacity} seats).
                </p>
              )}
            </div>
          </div>

          {/* Guest Information */}
          <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-3">
            <span className="text-[11px] font-bold text-[#003527] uppercase tracking-wider block">
              Guest Contact Details
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-[#404944] block mb-1">
                  Guest Full Name *
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  required
                  className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#003527]"
                />
              </div>

              <div>
                <label className="font-bold text-[#404944] block mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="e.g. +91 98765 43210"
                  required
                  className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#003527]"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-[#404944] block mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="e.g. guest@example.com"
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#003527]"
              />
            </div>
          </div>

          {/* Schedule Date & Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-[#404944] block mb-1">
                Booking Date *
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527]"
              />
            </div>

            <div>
              <label className="font-bold text-[#404944] block mb-1">
                Booking Time *
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527]"
              >
                <option value="12:00">12:00 PM (Lunch)</option>
                <option value="13:00">01:00 PM (Lunch)</option>
                <option value="14:00">02:00 PM (Lunch)</option>
                <option value="19:00">07:00 PM (Dinner)</option>
                <option value="19:30">07:30 PM (Dinner)</option>
                <option value="20:00">08:00 PM (Dinner)</option>
                <option value="20:30">08:30 PM (Dinner)</option>
                <option value="21:00">09:00 PM (Dinner)</option>
                <option value="21:30">09:30 PM (Dinner)</option>
                <option value="22:00">10:00 PM (Late Dinner)</option>
              </select>
            </div>
          </div>

          {/* Special Notes */}
          <div>
            <label className="font-bold text-[#404944] block mb-1">
              Special Requests / Notes
            </label>
            <textarea
              rows={2}
              value={specialNotes}
              onChange={(e) => setSpecialNotes(e.target.value)}
              placeholder="e.g. Birthday celebration, needs quiet corner, dietary allergies..."
              className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#003527]"
            />
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-xl font-medium hover:bg-gray-50 transition-all text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#003527] text-white font-bold rounded-xl hover:bg-[#064e3b] transition-all flex items-center gap-1.5 text-xs shadow-sm"
            >
              <span className="material-symbols-outlined text-sm">bookmark_add</span>
              <span>Confirm Reservation</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
