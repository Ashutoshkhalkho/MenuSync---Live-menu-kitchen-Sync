export type ViewMode = 
  | 'login'
  | 'kitchen-dashboard'
  | 'kitchen-queue'
  | 'tables'
  | 'analytics'
  | 'menu-admin'
  | 'guest-ordering'
  | 'guest-tracker'
  | 'staff'
  | 'settings';

export type TableStatus = 'available' | 'occupied' | 'cleaning' | 'reserved';

export interface TableItem {
  id: string;
  name: string;
  capacity: number;
  currentGuests?: number;
  status: TableStatus;
  startedTime?: string;
  elapsedMinutes?: number;
  orderStatus?: string;
  totalDue?: number;
  billPaid?: boolean;
  arrivalTime?: string;
  section: 'main' | 'patio';
}

export type KitchenStage = 'new' | 'cooking' | 'ready' | 'served';

export interface KitchenOrder {
  id: string;
  orderNum: string;
  tableOrType: string;
  title: string;
  details: string;
  timeAgo: string;
  priority?: 'normal' | 'urgent' | 'active';
  tag?: string;
  assignedChef?: string;
  chefAvatar?: string;
  stage: KitchenStage;
  timer?: string;
}

export interface MenuItem {
  id: string;
  title: string;
  category: 'starters' | 'mains' | 'steaks' | 'seafood' | 'desserts' | 'drinks';
  price: number;
  description: string;
  imageUrl: string;
  inStockCount: number;
  isAvailable: boolean;
  tag?: 'Main' | 'Active' | 'Low Stock' | 'Inactive' | 'Chef Special' | 'Vegetarian' | 'Seafood' | 'Dessert' | 'Cocktail';
  revenueThisMonth?: number;
  recentRemovalsCount?: number;
  autoLowStockReason?: string;
}

export interface OrderRemovalRecord {
  id: string;
  menuItemId: string;
  menuItemTitle: string;
  tableOrOrderNum: string;
  removedQuantity: number;
  reason: 'Guest Modification' | 'Kitchen Out-of-Stock' | 'Chef Rejection' | 'Table Cancellation';
  timestampMinutesAgo: number;
  timestamp: string;
}

export interface WaitlistItem {
  id: string;
  name: string;
  partySize: number;
  waitTime: string;
  initials: string;
}

export interface RiskSignal {
  id: string;
  title: string;
  description: string;
  type: 'error' | 'warning' | 'info';
  colorClass: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
}

export interface Reservation {
  id: string;
  tableId: string;
  tableName: string;
  guestName: string;
  guestPhone: string;
  guestEmail?: string;
  partySize: number;
  date: string;
  time: string;
  specialNotes?: string;
  status: 'confirmed' | 'seated' | 'cancelled';
  createdAt: string;
}

