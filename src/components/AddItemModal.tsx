import React, { useState } from 'react';
import { MenuItem } from '../types';

interface AddItemModalProps {
  onClose: () => void;
  onAddItem: (item: Omit<MenuItem, 'id'>) => void;
}

export const AddItemModal: React.FC<AddItemModalProps> = ({ onClose, onAddItem }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<MenuItem['category']>('mains');
  const [price, setPrice] = useState('650.00');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState(
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBVpnhRXRv6_IKu1ocJ2fi0dO22RMLT1DiFuysSc_SEIBa5qb7aiXfwERRQcnxLZ83ggFH5JbMWSTeZRrR8QqDEuECWUgX9jr3kGUkQyzSMsW-uQEmjDBsYQP32iq99lMw8fi1aLkrkUsnJPB25GQrlPTPy9vVrLhMdrNrlftN0xjeUghkIMcSuD5YcfiejPw1LcXo4mBlKg8Tl_VjFpfTj6aLrTf0GjccMujtYmKxkhppyT-o_WErNmNfEFMfy3nVWqjnaoQ2iJehd'
  );
  const [inStockCount, setInStockCount] = useState('25');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddItem({
      title: title || 'New Artisan Dish',
      category,
      price: parseFloat(price) || 650,
      description: description || 'Fresh chef preparation.',
      imageUrl,
      inStockCount: parseInt(inStockCount, 10) || 20,
      isAvailable: true,
      tag: 'Chef Special',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-[#E5E7EB] space-y-4 animate-in fade-in zoom-in-95">
        <div className="flex justify-between items-center border-b pb-3">
          <h3 className="font-headline-md text-lg font-bold text-[#191c1b]">
            Add New Menu Item
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-[#404944] block mb-1">Dish Title:</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Chilean Sea Bass"
              required
              className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-[#404944] block mb-1">Category:</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as MenuItem['category'])}
                className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527]"
              >
                <option value="starters">Starters</option>
                <option value="mains">Main Course</option>
                <option value="steaks">Signature Steaks</option>
                <option value="seafood">Seafood</option>
                <option value="desserts">Desserts</option>
                <option value="drinks">Wine & Cocktails</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-[#404944] block mb-1">Price (₹):</label>
              <input
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527]"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-[#404944] block mb-1">Description:</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed culinary ingredients description..."
              className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#003527]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-[#404944] block mb-1">In-Stock Count:</label>
              <input
                type="number"
                value={inStockCount}
                onChange={(e) => setInStockCount(e.target.value)}
                className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527]"
              />
            </div>

            <div>
              <label className="font-bold text-[#404944] block mb-1">Image URL:</label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full bg-[#f2f4f1] border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#003527]"
              />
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
              Save Menu Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
