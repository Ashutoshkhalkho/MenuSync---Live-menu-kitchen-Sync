import React, { useState } from 'react';
import { TableItem, TableStatus, WaitlistItem, Reservation } from '../types';
import { ReserveTableModal } from './ReserveTableModal';

interface TableManagementProps {
  tables: TableItem[];
  waitlist: WaitlistItem[];
  reservations: Reservation[];
  onUpdateTableStatus: (id: string, status: TableStatus, guestCount?: number) => void;
  onSeatWaitlist: (waitlistId: string, tableId: string) => void;
  onReserveTable: (
    reservation: Omit<Reservation, 'id' | 'createdAt' | 'status'>
  ) => void;
  onSeatReservation: (reservationId: string) => void;
  onCancelReservation: (reservationId: string) => void;
}

export const TableManagement: React.FC<TableManagementProps> = ({
  tables,
  waitlist,
  reservations,
  onUpdateTableStatus,
  onSeatWaitlist,
  onReserveTable,
  onSeatReservation,
  onCancelReservation,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewType, setViewType] = useState<'grid' | 'floor'>('grid');
  const [assigningWaitlist, setAssigningWaitlist] = useState<WaitlistItem | null>(null);

  // Reserve modal state
  const [isReserveModalOpen, setIsReserveModalOpen] = useState(false);
  const [reservePreselectedTableId, setReservePreselectedTableId] = useState<string | undefined>();

  const filteredTables = tables.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeReservations = reservations.filter((r) => r.status === 'confirmed');

  const total = tables.length;
  const available = tables.filter((t) => t.status === 'available').length;
  const occupied = tables.filter((t) => t.status === 'occupied').length;
  const cleaning = tables.filter((t) => t.status === 'cleaning').length;
  const reservedCount = tables.filter((t) => t.status === 'reserved').length;

  const handleOpenReserveModal = (tableId?: string) => {
    setReservePreselectedTableId(tableId);
    setIsReserveModalOpen(true);
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg text-2xl md:text-3xl font-bold text-[#191c1b]">
            Table Management & Floor Layout
          </h1>
          <p className="text-xs md:text-sm text-[#404944] mt-1">
            Real-time table turnover, occupancy monitoring, and scheduled guest reservations.
          </p>
        </div>

        {/* Action Controls & Reserve Button */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => handleOpenReserveModal()}
            className="bg-[#003527] text-white text-xs font-label-md px-4 py-2.5 rounded-xl hover:bg-[#064e3b] transition-all flex items-center gap-1.5 shadow-sm font-bold"
          >
            <span className="material-symbols-outlined text-base">event_seat</span>
            <span>Reserve Table</span>
          </button>

          <div className="relative">
            <input
              type="text"
              placeholder="Search table #..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white border border-[#bfc9c3] rounded-xl pl-9 pr-4 py-2 text-xs font-body-sm focus:outline-none focus:ring-1 focus:ring-[#003527]"
            />
            <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
              search
            </span>
          </div>

          <div className="flex bg-[#eceeeb] p-1 rounded-xl text-xs font-label-md">
            <button
              onClick={() => setViewType('grid')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                viewType === 'grid'
                  ? 'bg-white text-[#003527] font-bold shadow-sm'
                  : 'text-[#404944]'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewType('floor')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                viewType === 'floor'
                  ? 'bg-white text-[#003527] font-bold shadow-sm'
                  : 'text-[#404944]'
              }`}
            >
              Floor Map
            </button>
          </div>
        </div>
      </div>

      {/* OVERVIEW BENTO METRICS */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="glass-card rounded-2xl p-4 border border-[#E5E7EB] bg-white">
          <span className="text-xs text-[#404944] font-label-sm">Total Capacity</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold font-headline-md text-[#191c1b]">
              {total}
            </span>
            <span className="text-xs text-gray-500 font-label-sm">48 seats</span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-[#E5E7EB] bg-white">
          <span className="text-xs text-[#006c49] font-label-sm font-bold">Available Now</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold font-headline-md text-[#006c49]">
              {available}
            </span>
            <span className="text-xs text-[#006c49]">Ready</span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-[#E5E7EB] bg-white">
          <span className="text-xs text-[#ba1a1a] font-label-sm font-bold">Occupied</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold font-headline-md text-[#191c1b]">
              {occupied}
            </span>
            <span className="text-xs text-gray-500 font-label-sm">
              {Math.round((occupied / total) * 100)}%
            </span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-[#E5E7EB] bg-white">
          <span className="text-xs text-purple-700 font-label-sm font-bold">Reserved</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold font-headline-md text-purple-900">
              {reservedCount}
            </span>
            <span className="text-xs text-purple-700 font-label-sm">Bookings</span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-[#E5E7EB] bg-white">
          <span className="text-xs text-amber-700 font-label-sm font-bold">In Cleaning</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold font-headline-md text-amber-800">
              {cleaning}
            </span>
            <span className="text-xs text-amber-700 font-label-sm">Bussing</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT AREA: TABLES GRID + SIDEBAR BENTO */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* TABLES GRID (2 COLS ON LG) */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-headline-md font-bold text-lg text-[#191c1b] flex items-center justify-between">
            <span>Main Dining Room & Patio</span>
            <span className="text-xs text-[#404944] font-normal">
              Showing {filteredTables.length} tables
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTables.map((table) => {
              const isOccupied = table.status === 'occupied';
              const isAvailable = table.status === 'available';
              const isCleaning = table.status === 'cleaning';
              const isReserved = table.status === 'reserved';

              // Find active reservation for this table
              const tableReservation = activeReservations.find(
                (r) => r.tableId === table.id
              );

              return (
                <div
                  key={table.id}
                  className={`glass-card rounded-2xl p-5 border transition-all flex flex-col justify-between ${
                    isOccupied
                      ? 'border-emerald-200 bg-emerald-50/10'
                      : isCleaning
                      ? 'border-amber-200 bg-amber-50/10'
                      : isReserved
                      ? 'border-purple-200 bg-purple-50/20'
                      : 'border-[#E5E7EB] bg-white'
                  }`}
                >
                  <div>
                    {/* Card Header */}
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-[#404944] tracking-wider block">
                          {table.section === 'patio' ? 'Patio Area' : 'Main Floor'}
                        </span>
                        <h4 className="font-headline-md text-lg font-bold text-[#191c1b]">
                          {table.name}
                        </h4>
                      </div>

                      {/* Status Badge */}
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full capitalize ${
                          isOccupied
                            ? 'bg-[#003527] text-white'
                            : isAvailable
                            ? 'bg-emerald-100 text-[#006c49]'
                            : isCleaning
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-purple-100 text-purple-900 border border-purple-300'
                        }`}
                      >
                        {table.status}
                      </span>
                    </div>

                    {/* Table Specs */}
                    <div className="mt-3 space-y-1.5 text-xs text-[#404944]">
                      <div className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-sm">groups</span>
                        <span>
                          Seats {table.capacity} guests
                          {isOccupied && table.currentGuests
                            ? ` (${table.currentGuests} seated)`
                            : ''}
                        </span>
                      </div>

                      {isOccupied && (
                        <>
                          <div className="flex items-center gap-1.5 text-[#003527] font-medium">
                            <span className="material-symbols-outlined text-sm">schedule</span>
                            <span>
                              {table.elapsedMinutes}m elapsed · {table.orderStatus}
                            </span>
                          </div>

                          <div className="flex items-center justify-between pt-1">
                            <span className="font-bold text-[#191c1b]">
                              Total: ₹{table.totalDue?.toFixed(2)}
                            </span>
                            {table.billPaid ? (
                              <span className="bg-emerald-100 text-[#006c49] text-[10px] font-bold px-2 py-0.5 rounded">
                                PAID ✓
                              </span>
                            ) : (
                              <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded">
                                UNPAID
                              </span>
                            )}
                          </div>
                        </>
                      )}

                      {/* Reserved Table Details */}
                      {isReserved && tableReservation && (
                        <div className="p-2.5 bg-purple-50/80 rounded-xl border border-purple-100 space-y-1 text-xs mt-2">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-purple-950 flex items-center gap-1">
                              <span className="material-symbols-outlined text-sm text-purple-700">
                                person
                              </span>
                              {tableReservation.guestName}
                            </span>
                            <span className="bg-purple-200/60 text-purple-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                              {tableReservation.time}
                            </span>
                          </div>
                          <p className="text-[11px] text-purple-800 flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">call</span>
                            {tableReservation.guestPhone} · Party of {tableReservation.partySize}
                          </p>
                          {tableReservation.specialNotes && (
                            <p className="text-[10px] italic text-purple-900/80 pt-0.5">
                              "{tableReservation.specialNotes}"
                            </p>
                          )}
                        </div>
                      )}

                      {isReserved && !tableReservation && table.arrivalTime && (
                        <div className="p-2.5 bg-purple-50 rounded-xl border border-purple-100 text-xs mt-2 text-purple-900">
                          <span className="font-bold block">Reserved Arrival: {table.arrivalTime}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="mt-5 pt-3 border-t border-[#bfc9c3]/20 flex items-center justify-between gap-2">
                    {isAvailable && (
                      <div className="flex items-center gap-2 w-full">
                        <button
                          onClick={() =>
                            onUpdateTableStatus(table.id, 'occupied', table.capacity)
                          }
                          className="flex-1 bg-[#003527] text-white text-xs font-label-md py-2 rounded-xl hover:bg-[#064e3b] transition-all flex items-center justify-center gap-1"
                        >
                          <span className="material-symbols-outlined text-sm">person_add</span>
                          <span>Walk-in</span>
                        </button>
                        <button
                          onClick={() => handleOpenReserveModal(table.id)}
                          className="flex-1 border border-[#003527] text-[#003527] hover:bg-emerald-50/50 text-xs font-label-md py-2 rounded-xl transition-all flex items-center justify-center gap-1 font-bold"
                        >
                          <span className="material-symbols-outlined text-sm">bookmark_add</span>
                          <span>Reserve</span>
                        </button>
                      </div>
                    )}

                    {isReserved && tableReservation && (
                      <div className="flex items-center gap-2 w-full">
                        <button
                          onClick={() => onSeatReservation(tableReservation.id)}
                          className="flex-1 bg-purple-900 text-white text-xs font-label-md py-2 rounded-xl hover:bg-purple-950 transition-all flex items-center justify-center gap-1 font-bold shadow-sm"
                        >
                          <span className="material-symbols-outlined text-sm">person_pin</span>
                          <span>Seat Party</span>
                        </button>
                        <button
                          onClick={() => onCancelReservation(tableReservation.id)}
                          className="px-3 border border-red-200 text-red-700 hover:bg-red-50 text-xs py-2 rounded-xl transition-all flex items-center justify-center"
                          title="Cancel Reservation"
                        >
                          <span className="material-symbols-outlined text-sm">cancel</span>
                        </button>
                      </div>
                    )}

                    {isReserved && !tableReservation && (
                      <button
                        onClick={() =>
                          onUpdateTableStatus(table.id, 'occupied', table.capacity)
                        }
                        className="w-full bg-purple-900 text-white text-xs font-label-md py-2 rounded-xl hover:bg-purple-950 transition-all flex items-center justify-center gap-1 font-bold"
                      >
                        <span className="material-symbols-outlined text-sm">person_pin</span>
                        <span>Seat Reserved Party</span>
                      </button>
                    )}

                    {isOccupied && (
                      <button
                        onClick={() => onUpdateTableStatus(table.id, 'cleaning')}
                        className="w-full bg-amber-700 text-white text-xs font-label-md py-2 rounded-xl hover:bg-amber-800 transition-all flex items-center justify-center gap-1"
                      >
                        <span className="material-symbols-outlined text-sm">cleaning_services</span>
                        <span>Clear Table</span>
                      </button>
                    )}

                    {isCleaning && (
                      <button
                        onClick={() => onUpdateTableStatus(table.id, 'available')}
                        className="w-full bg-[#006c49] text-white text-xs font-label-md py-2 rounded-xl hover:bg-[#005237] transition-all flex items-center justify-center gap-1"
                      >
                        <span className="material-symbols-outlined text-sm">check_circle</span>
                        <span>Mark Ready</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SIDEBAR BENTO: RESERVATIONS, WAITLIST & PATIO */}
        <div className="space-y-6">
          {/* Scheduled Reservations Bento */}
          <div className="glass-card rounded-2xl p-5 border border-purple-200 bg-white space-y-4 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-headline-md text-base font-bold text-[#191c1b] flex items-center gap-1.5">
                  <span>Scheduled Reservations</span>
                </h3>
                <p className="text-xs text-[#404944]">
                  {activeReservations.length} upcoming bookings
                </p>
              </div>
              <button
                onClick={() => handleOpenReserveModal()}
                className="w-7 h-7 rounded-lg bg-purple-50 text-purple-900 hover:bg-purple-100 flex items-center justify-center transition-all"
                title="New Reservation"
              >
                <span className="material-symbols-outlined text-base">add</span>
              </button>
            </div>

            <div className="space-y-3 max-h-72 overflow-y-auto custom-scrollbar pr-1">
              {activeReservations.length === 0 ? (
                <p className="text-xs text-gray-400 italic text-center py-4">
                  No upcoming reservations scheduled.
                </p>
              ) : (
                activeReservations.map((res) => (
                  <div
                    key={res.id}
                    className="p-3 bg-purple-50/60 rounded-xl border border-purple-100 flex flex-col gap-2"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-[#191c1b]">{res.guestName}</span>
                          <span className="text-[10px] bg-purple-200 text-purple-900 px-2 py-0.5 rounded-full font-bold">
                            {res.time}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#404944] mt-0.5">
                          {res.tableName} · Party of {res.partySize} · {res.guestPhone}
                        </p>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onSeatReservation(res.id)}
                          className="bg-purple-900 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg hover:bg-purple-950 transition-all"
                          title="Seat Party"
                        >
                          Seat
                        </button>
                        <button
                          onClick={() => onCancelReservation(res.id)}
                          className="text-gray-400 hover:text-red-600 p-1 rounded"
                          title="Cancel"
                        >
                          <span className="material-symbols-outlined text-sm">close</span>
                        </button>
                      </div>
                    </div>

                    {res.specialNotes && (
                      <p className="text-[10px] italic text-purple-900/80 bg-white/60 p-1.5 rounded-lg border border-purple-100">
                        Note: {res.specialNotes}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Active Waitlist Bento */}
          <div className="glass-card rounded-2xl p-5 border border-[#E5E7EB] bg-white space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-headline-md text-base font-bold text-[#191c1b]">
                  Active Waitlist
                </h3>
                <p className="text-xs text-[#404944]">
                  {waitlist.length} parties waiting
                </p>
              </div>
              <span className="material-symbols-outlined text-[#003527]">hourglass_top</span>
            </div>

            <div className="space-y-3">
              {waitlist.length === 0 ? (
                <p className="text-xs text-gray-400 italic text-center py-4">
                  Waitlist is currently empty.
                </p>
              ) : (
                waitlist.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 bg-[#f2f4f1] rounded-xl flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#003527] text-white flex items-center justify-center text-xs font-bold">
                        {item.initials}
                      </div>
                      <div>
                        <p className="font-bold text-xs text-[#191c1b]">{item.name}</p>
                        <p className="text-[11px] text-[#404944]">
                          Party of {item.partySize} · {item.waitTime}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setAssigningWaitlist(item)}
                      className="bg-[#003527] text-white text-xs font-label-md px-3 py-1.5 rounded-lg hover:bg-[#064e3b]"
                    >
                      Seat Party
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Patio Occupancy Visualizer */}
          <div className="glass-card rounded-2xl p-5 border border-[#E5E7EB] bg-white space-y-3">
            <h3 className="font-headline-md text-base font-bold text-[#191c1b]">
              Patio Section Capacity
            </h3>
            <div className="w-full bg-[#f2f4f1] h-3 rounded-full overflow-hidden flex">
              <div className="bg-[#003527] h-full w-3/4 rounded-full" />
            </div>
            <div className="flex justify-between text-xs text-[#404944]">
              <span>Occupied: 3/4 Tables</span>
              <span className="font-bold text-[#003527]">75% Full</span>
            </div>
          </div>
        </div>
      </div>

      {/* RESERVE TABLE MODAL */}
      {isReserveModalOpen && (
        <ReserveTableModal
          tables={tables}
          preselectedTableId={reservePreselectedTableId}
          onClose={() => setIsReserveModalOpen(false)}
          onReserveTable={onReserveTable}
        />
      )}

      {/* WAITLIST SEATING DIALOG */}
      {assigningWaitlist && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl space-y-4">
            <h3 className="font-headline-md text-lg font-bold text-[#191c1b]">
              Seat Party: {assigningWaitlist.name}
            </h3>
            <p className="text-xs text-[#404944]">
              Select an available table for party of {assigningWaitlist.partySize}:
            </p>

            <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
              {tables
                .filter((t) => t.status === 'available')
                .map((availTable) => (
                  <button
                    key={availTable.id}
                    onClick={() => {
                      onSeatWaitlist(assigningWaitlist.id, availTable.id);
                      setAssigningWaitlist(null);
                    }}
                    className="w-full text-left p-3 rounded-xl border border-gray-200 hover:border-[#003527] hover:bg-emerald-50/30 text-xs flex justify-between items-center"
                  >
                    <div>
                      <span className="font-bold text-[#191c1b]">{availTable.name}</span>
                      <span className="text-[#404944] block">
                        Fits up to {availTable.capacity} guests
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-[#003527]">
                      arrow_forward
                    </span>
                  </button>
                ))}
            </div>

            <button
              onClick={() => setAssigningWaitlist(null)}
              className="w-full py-2 text-xs font-label-md border border-gray-300 rounded-xl"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

