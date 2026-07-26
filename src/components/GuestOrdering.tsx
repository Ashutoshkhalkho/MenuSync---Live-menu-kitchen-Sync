import React, { useState } from 'react';
import { MenuItem, CartItem } from '../types';

interface GuestOrderingProps {
  menuItems: MenuItem[];
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onRemoveFromCart: (itemId: string) => void;
  onCheckout: () => void;
}

export const GuestOrdering: React.FC<GuestOrderingProps> = ({
  menuItems,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onCheckout,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [specialInstructions, setSpecialInstructions] = useState('');

  const categories = [
    { id: 'all', label: 'Full Menu' },
    { id: 'starters', label: 'Starters' },
    { id: 'mains', label: 'Chef Entrées' },
    { id: 'seafood', label: 'Fresh Seafood' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'drinks', label: 'Artisanal Drinks' },
  ];

  const filteredItems = menuItems.filter(
    (item) =>
      item.isAvailable &&
      (selectedCategory === 'all' || item.category === selectedCategory)
  );

  const subtotal = cart.reduce((acc, c) => acc + c.menuItem.price * c.quantity, 0);
  const serviceCharge = subtotal * 0.1;
  const total = subtotal + serviceCharge;

  const heroItem = menuItems.find((m) => m.id === 'mi-7') || menuItems[0];

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* CHEF SPECIAL HERO BANNER */}
      {heroItem && (
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#003527] to-[#005237] text-white p-6 md:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="bg-[#6ffbbe] text-[#002117] text-xs font-bold px-3 py-1 rounded-full font-label-sm inline-block">
              Chef's Highlight of the Evening
            </span>
            <h1 className="font-headline-lg text-2xl md:text-4xl font-bold tracking-tight leading-tight">
              {heroItem.title}
            </h1>
            <p className="text-xs md:text-sm text-gray-200 opacity-90 line-clamp-2">
              {heroItem.description}
            </p>
            <div className="flex items-center gap-4 pt-2">
              <span className="font-headline-md text-2xl font-bold">
                ₹{heroItem.price.toFixed(2)}
              </span>
              <button
                onClick={() => onAddToCart(heroItem)}
                className="bg-white text-[#003527] font-bold text-xs md:text-sm px-5 py-2.5 rounded-xl hover:bg-gray-100 transition-all flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span className="material-symbols-outlined text-lg">add_shopping_cart</span>
                <span>Add Special to Table</span>
              </button>
            </div>
          </div>

          <div className="w-full md:w-64 h-48 md:h-56 rounded-2xl overflow-hidden shadow-2xl shrink-0">
            <img
              src={heroItem.imageUrl}
              alt={heroItem.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* CATEGORY SELECTOR */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2.5 rounded-xl text-xs font-label-md whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? 'bg-[#003527] text-white font-bold shadow-md'
                : 'bg-white border border-[#bfc9c3]/30 text-[#404944] hover:bg-gray-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* MAIN LAYOUT: DISHES GRID + STICKY CART */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* DISHES LISTING */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filteredItems.map((item) => {
            const inCart = cart.find((c) => c.menuItem.id === item.id);

            return (
              <div
                key={item.id}
                className="glass-card rounded-2xl p-4 border border-[#E5E7EB] bg-white flex flex-col justify-between hover:shadow-lg transition-all"
              >
                <div>
                  <div className="relative h-44 rounded-xl overflow-hidden mb-3 bg-gray-100">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    {item.tag && (
                      <span className="absolute top-2 left-2 bg-white/90 backdrop-blur-md text-[#191c1b] text-[10px] font-bold px-2.5 py-1 rounded-full">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-headline-md text-base font-bold text-[#191c1b]">
                      {item.title}
                    </h3>
                    <span className="font-headline-md text-base font-bold text-[#003527]">
                      ₹{item.price.toFixed(2)}
                    </span>
                  </div>

                  <p className="font-body-sm text-xs text-[#404944] mt-1.5 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#bfc9c3]/20 flex items-center justify-between">
                  {inCart ? (
                    <div className="flex items-center gap-3 bg-[#f2f4f1] px-3 py-1.5 rounded-xl text-xs font-bold">
                      <button
                        onClick={() => onRemoveFromCart(item.id)}
                        className="w-6 h-6 rounded-full bg-white text-[#003527] flex items-center justify-center hover:bg-gray-200"
                      >
                        -
                      </button>
                      <span className="text-[#003527]">{inCart.quantity}</span>
                      <button
                        onClick={() => onAddToCart(item)}
                        className="w-6 h-6 rounded-full bg-[#003527] text-white flex items-center justify-center hover:bg-[#064e3b]"
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => onAddToCart(item)}
                      className="w-full bg-[#003527] hover:bg-[#064e3b] text-white text-xs font-label-md py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-base">add</span>
                      <span>Add to Table Order</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* STICKY CART SIDEBAR */}
        <div className="glass-card rounded-2xl p-6 border border-[#E5E7EB] bg-white space-y-6 sticky top-20 shadow-md">
          <div className="flex justify-between items-center border-b border-[#bfc9c3]/30 pb-4">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#006c49] block">
                Live Dining Session
              </span>
              <h3 className="font-headline-md text-lg font-bold text-[#191c1b]">
                Table 12 Order Summary
              </h3>
            </div>
            <span className="material-symbols-outlined text-[#003527]">shopping_bag</span>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-8 text-gray-400 space-y-2">
              <span className="material-symbols-outlined text-3xl">no_food</span>
              <p className="text-xs">Your table cart is empty.</p>
              <p className="text-[11px]">Select items from the menu to begin.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-3 max-h-60 overflow-y-auto custom-scrollbar pr-1">
                {cart.map((c) => (
                  <div
                    key={c.menuItem.id}
                    className="flex justify-between items-center text-xs pb-2 border-b border-gray-100"
                  >
                    <div>
                      <p className="font-bold text-[#191c1b]">{c.menuItem.title}</p>
                      <p className="text-[11px] text-[#404944]">
                        ₹{c.menuItem.price.toFixed(2)} × {c.quantity}
                      </p>
                    </div>
                    <span className="font-bold text-[#003527]">
                      ₹{(c.menuItem.price * c.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#404944] block mb-1">
                  Kitchen Notes / Dietary Request:
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dressing on side, nut allergy..."
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#003527]"
                />
              </div>

              {/* Price Calculation */}
              <div className="space-y-1.5 pt-2 text-xs border-t border-[#bfc9c3]/30">
                <div className="flex justify-between text-[#404944]">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#404944]">
                  <span>Service Charge (10%)</span>
                  <span>₹{serviceCharge.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-base text-[#191c1b] pt-2 border-t">
                  <span>Grand Total</span>
                  <span className="text-[#003527]">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={onCheckout}
                className="w-full bg-[#003527] hover:bg-[#064e3b] text-white font-label-md text-sm py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Submit Order to Kitchen</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </div>
          )}

          {/* LOYALTY CARD */}
          <div className="bg-[#f2f4f1] rounded-xl p-3.5 text-xs text-[#003527] space-y-1 border border-[#003527]/10">
            <div className="flex justify-between items-center font-bold">
              <span>SynClub Loyalty Member</span>
              <span className="text-[10px] bg-[#003527] text-white px-2 py-0.5 rounded">
                860 PTS
              </span>
            </div>
            <p className="text-[11px] text-[#404944]">
              You're 140 pts away from a complimentary Valrhona Lava Cake!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
