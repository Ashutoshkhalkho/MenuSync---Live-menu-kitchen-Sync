import { useState, useEffect } from 'react';
import {
  ViewMode,
  KitchenOrder,
  TableItem,
  MenuItem,
  WaitlistItem,
  CartItem,
  KitchenStage,
  TableStatus,
  Reservation,
  OrderRemovalRecord,
  RiskSignal,
} from './types';
import {
  INITIAL_KITCHEN_ORDERS,
  INITIAL_TABLES,
  INITIAL_MENU_ITEMS,
  INITIAL_WAITLIST,
  INITIAL_RISK_SIGNALS,
  INITIAL_RESERVATIONS,
  INITIAL_ORDER_REMOVALS,
} from './data/mockData';

import { Sidebar } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { LoginScreen } from './components/LoginScreen';
import { KitchenDashboard } from './components/KitchenDashboard';
import { KitchenQueue } from './components/KitchenQueue';
import { TableManagement } from './components/TableManagement';
import { ExecutiveAnalytics } from './components/ExecutiveAnalytics';
import { MenuAdmin } from './components/MenuAdmin';
import { GuestOrdering } from './components/GuestOrdering';
import { GuestTracker } from './components/GuestTracker';
import { NewOrderModal } from './components/NewOrderModal';
import { AddItemModal } from './components/AddItemModal';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Application state
  const [orders, setOrders] = useState<KitchenOrder[]>(INITIAL_KITCHEN_ORDERS);
  const [tables, setTables] = useState<TableItem[]>(INITIAL_TABLES);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [waitlist, setWaitlist] = useState<WaitlistItem[]>(INITIAL_WAITLIST);
  const [reservations, setReservations] = useState<Reservation[]>(INITIAL_RESERVATIONS);
  const [orderRemovals, setOrderRemovals] = useState<OrderRemovalRecord[]>(INITIAL_ORDER_REMOVALS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [riskSignals, setRiskSignals] = useState<RiskSignal[]>(INITIAL_RISK_SIGNALS);

  // Modals state
  const [isNewOrderModalOpen, setIsNewOrderModalOpen] = useState(false);
  const [isAddItemModalOpen, setIsAddItemModalOpen] = useState(false);

  // Fetch initial data from server API
  useEffect(() => {
    fetch('/api/menu')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setMenuItems(data);
        }
      })
      .catch((err) => console.error('Error fetching menu:', err));

    fetch('/api/orders')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setOrders(data);
        }
      })
      .catch((err) => console.error('Error fetching orders:', err));

    fetch('/api/forecast')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setRiskSignals(data);
        }
      })
      .catch((err) => console.error('Error fetching risk signals:', err));
  }, []);

  // Handlers for Kitchen Orders
  const handleUpdateStage = (id: string, stage: KitchenStage) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, stage } : o))
    );
    fetch(`/api/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage }),
    }).catch((err) => console.error('Error updating order stage:', err));
  };

  const handleCreateOrder = (
    tableOrType: string,
    title: string,
    details: string,
    priority: 'normal' | 'urgent'
  ) => {
    const newOrder: KitchenOrder = {
      id: `ko-${Date.now()}`,
      orderNum: `#${Math.floor(1000 + Math.random() * 9000)}`,
      tableOrType,
      title,
      details,
      timeAgo: 'Just now',
      priority,
      stage: 'new',
    };
    setOrders([newOrder, ...orders]);
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tableOrType, title, details, priority }),
    }).catch((err) => console.error('Error creating order:', err));
  };

  // Handlers for Tables
  const handleUpdateTableStatus = (
    id: string,
    status: TableStatus,
    guestCount?: number
  ) => {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          if (status === 'occupied') {
            return {
              ...t,
              status,
              currentGuests: guestCount || t.capacity,
              startedTime: 'Now',
              elapsedMinutes: 0,
              orderStatus: 'Seated',
              totalDue: 0,
              billPaid: false,
            };
          }
          if (status === 'available') {
            return {
              ...t,
              status,
              currentGuests: undefined,
              startedTime: undefined,
              elapsedMinutes: undefined,
              orderStatus: undefined,
              totalDue: undefined,
              billPaid: undefined,
            };
          }
          return { ...t, status };
        }
        return t;
      })
    );
  };

  const handleSeatWaitlist = (waitlistId: string, tableId: string) => {
    const wlItem = waitlist.find((w) => w.id === waitlistId);
    if (!wlItem) return;

    setTables((prev) =>
      prev.map((t) =>
        t.id === tableId
          ? {
              ...t,
              status: 'occupied',
              currentGuests: wlItem.partySize,
              startedTime: 'Just seated',
              elapsedMinutes: 0,
              orderStatus: 'Seated',
              totalDue: 0,
            }
          : t
      )
    );

    setWaitlist((prev) => prev.filter((w) => w.id !== waitlistId));
  };

  // Handlers for Reservations
  const handleReserveTable = (
    newRes: Omit<Reservation, 'id' | 'createdAt' | 'status'>
  ) => {
    const created: Reservation = {
      ...newRes,
      id: `res-${Date.now()}`,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    setReservations((prev) => [created, ...prev]);

    // Update table status
    setTables((prev) =>
      prev.map((t) =>
        t.id === newRes.tableId
          ? {
              ...t,
              status: 'reserved',
              arrivalTime: newRes.time,
            }
          : t
      )
    );
  };

  const handleSeatReservation = (reservationId: string) => {
    const res = reservations.find((r) => r.id === reservationId);
    if (!res) return;

    setReservations((prev) =>
      prev.map((r) => (r.id === reservationId ? { ...r, status: 'seated' } : r))
    );

    setTables((prev) =>
      prev.map((t) =>
        t.id === res.tableId
          ? {
              ...t,
              status: 'occupied',
              currentGuests: res.partySize,
              startedTime: 'Just seated',
              elapsedMinutes: 0,
              orderStatus: 'Seated',
              totalDue: 0,
              billPaid: false,
            }
          : t
      )
    );
  };

  const handleCancelReservation = (reservationId: string) => {
    const res = reservations.find((r) => r.id === reservationId);
    if (!res) return;

    setReservations((prev) =>
      prev.map((r) => (r.id === reservationId ? { ...r, status: 'cancelled' } : r))
    );

    setTables((prev) =>
      prev.map((t) =>
        t.id === res.tableId
          ? {
              ...t,
              status: 'available',
              arrivalTime: undefined,
            }
          : t
      )
    );
  };

  // Handlers for Menu
  const handleToggleStock = (id: string) => {
    const item = menuItems.find((m) => m.id === id);
    if (!item) return;
    setMenuItems((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, isAvailable: !m.isAvailable } : m
      )
    );
    fetch(`/api/menu/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isAvailable: !item.isAvailable }),
    })
      .then(() => {
        // Refetch forecast to get updated risk signals based on new availability
        fetch('/api/forecast')
          .then((res) => res.json())
          .then((data) => {
            if (Array.isArray(data)) {
              setRiskSignals(data);
            }
          })
          .catch((err) => console.error('Error refetching forecast:', err));
      })
      .catch((err) => console.error('Error toggling stock:', err));
  };

  const handleAddItem = (newItem: Omit<MenuItem, 'id'>) => {
    const item: MenuItem = {
      ...newItem,
      id: `mi-${Date.now()}`,
    };
    setMenuItems([item, ...menuItems]);
  };

  const handleDeleteItem = (id: string) => {
    setMenuItems((prev) => prev.filter((m) => m.id !== id));
  };

  const handleMarkLowStock = (id: string, reason: string) => {
    setMenuItems((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              tag: 'Low Stock',
              autoLowStockReason: reason,
              inStockCount: Math.min(m.inStockCount, 6),
            }
          : m
      )
    );
  };

  const handleClearLowStock = (id: string) => {
    setMenuItems((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              tag: m.tag === 'Low Stock' ? 'Active' : m.tag,
              autoLowStockReason: undefined,
              inStockCount: m.inStockCount === 0 ? 15 : Math.max(m.inStockCount, 15),
            }
          : m
      )
    );
  };

  const handleAddOrderRemoval = (
    removal: Omit<OrderRemovalRecord, 'id' | 'timestamp'>
  ) => {
    const created: OrderRemovalRecord = {
      ...removal,
      id: `rem-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    setOrderRemovals((prev) => [created, ...prev]);
  };

  // Handlers for Guest Cart
  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map((c) =>
          c.menuItem.id === itemId ? { ...c, quantity: c.quantity - 1 } : c
        );
      }
      return prev.filter((c) => c.menuItem.id !== itemId);
    });
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    // Create order ticket for kitchen
    const titles = cart.map((c) => `${c.menuItem.title} x${c.quantity}`).join(', ');
    handleCreateOrder('Table 12', titles, 'Guest submitted from mobile menu.', 'normal');
    setCart([]);
    setCurrentView('guest-tracker');
  };

  const isGuestView = currentView === 'guest-ordering' || currentView === 'guest-tracker';
  const showSidebar = isLoggedIn && !isGuestView && currentView !== 'login';

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#191c1b] flex flex-col font-body">
      {/* Top Header Switcher Bar */}
      <TopNav
        currentView={currentView}
        onSelectView={(v) => {
          if (!isLoggedIn && (v === 'guest-ordering' || v === 'guest-tracker')) {
            setCurrentView(v);
          } else if (!isLoggedIn) {
            setCurrentView('login');
          } else {
            setCurrentView(v);
          }
        }}
        cartCount={cart.reduce((acc, c) => acc + c.quantity, 0)}
      />

      <div className="flex-1 flex relative">
        {/* Sidebar Navigation */}
        {showSidebar && (
          <Sidebar
            currentView={currentView}
            onSelectView={(v) => setCurrentView(v)}
            onOpenNewOrder={() => setIsNewOrderModalOpen(true)}
            onLogout={() => {
              setIsLoggedIn(false);
              setCurrentView('login');
            }}
          />
        )}

        {/* Main Content Area */}
        <main className={`flex-1 transition-all ${showSidebar ? 'md:ml-64' : ''}`}>
          {currentView === 'login' && (
            <LoginScreen
              onLoginSuccess={() => {
                setIsLoggedIn(true);
                setCurrentView('kitchen-queue');
              }}
            />
          )}

          {currentView === 'kitchen-dashboard' && (
            <KitchenDashboard
              orders={orders}
              onUpdateStage={handleUpdateStage}
              onOpenNewOrder={() => setIsNewOrderModalOpen(true)}
            />
          )}

          {currentView === 'kitchen-queue' && (
            <KitchenQueue
              orders={orders}
              onUpdateStage={handleUpdateStage}
              onOpenNewOrder={() => setIsNewOrderModalOpen(true)}
            />
          )}

          {currentView === 'tables' && (
            <TableManagement
              tables={tables}
              waitlist={waitlist}
              reservations={reservations}
              onUpdateTableStatus={handleUpdateTableStatus}
              onSeatWaitlist={handleSeatWaitlist}
              onReserveTable={handleReserveTable}
              onSeatReservation={handleSeatReservation}
              onCancelReservation={handleCancelReservation}
            />
          )}

          {currentView === 'analytics' && (
            <ExecutiveAnalytics riskSignals={riskSignals} />
          )}

          {currentView === 'menu-admin' && (
            <MenuAdmin
              menuItems={menuItems}
              orderRemovals={orderRemovals}
              onToggleStock={handleToggleStock}
              onOpenAddItem={() => setIsAddItemModalOpen(true)}
              onDeleteItem={handleDeleteItem}
              onMarkLowStock={handleMarkLowStock}
              onClearLowStock={handleClearLowStock}
              onAddOrderRemoval={handleAddOrderRemoval}
            />
          )}

          {currentView === 'guest-ordering' && (
            <GuestOrdering
              menuItems={menuItems}
              cart={cart}
              onAddToCart={handleAddToCart}
              onRemoveFromCart={handleRemoveFromCart}
              onCheckout={handleCheckout}
            />
          )}

          {currentView === 'guest-tracker' && (
            <GuestTracker onBackToMenu={() => setCurrentView('guest-ordering')} />
          )}
        </main>
      </div>

      {/* Global Modals */}
      {isNewOrderModalOpen && (
        <NewOrderModal
          menuItems={menuItems}
          onClose={() => setIsNewOrderModalOpen(false)}
          onCreateOrder={handleCreateOrder}
        />
      )}

      {isAddItemModalOpen && (
        <AddItemModal
          onClose={() => setIsAddItemModalOpen(false)}
          onAddItem={handleAddItem}
        />
      )}
    </div>
  );
}
