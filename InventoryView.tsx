import React, { useState } from 'react';
import { CollectibleItem } from '../types';
import { SearchIcon, TrashIcon, XIcon } from './Icons';

interface InventoryViewProps {
  items: CollectibleItem[];
  onDeleteItem: (id: string) => void;
}

export const InventoryView: React.FC<InventoryViewProps> = ({ items, onDeleteItem }) => {
  const [filter, setFilter] = useState('');
  // State to track which item is being deleted (if any)
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(filter.toLowerCase()) || 
    item.category.toLowerCase().includes(filter.toLowerCase())
  );

  const confirmDelete = () => {
    if (itemToDelete) {
      onDeleteItem(itemToDelete);
      setItemToDelete(null);
    }
  };

  return (
    <div className="flex flex-col h-full pt-12 pb-24 px-6 overflow-y-auto no-scrollbar relative">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-stone-800 mb-2">My Collection</h1>
        <p className="text-stone-600">You have {items.length} items collected</p>
      </header>

      <div className="relative mb-6">
        <input 
          type="text" 
          placeholder="Search items..." 
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full bg-white border border-stone-200 rounded-2xl py-3 pl-12 pr-4 text-stone-700 focus:outline-none focus:ring-2 focus:ring-pink-300"
        />
        <SearchIcon className="absolute left-4 top-3.5 text-stone-400 w-5 h-5" />
      </div>

      {filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-4">
             <span className="text-2xl">🧸</span>
          </div>
          <p className="text-stone-500">No items found.</p>
          <p className="text-stone-400 text-sm mt-1">Start by adding your first treasure!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-3xl p-3 shadow-sm hover:shadow-md transition-shadow relative group">
              <div className="aspect-square rounded-2xl bg-cream mb-3 overflow-hidden relative">
                 <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <div className="px-1">
                <span className="text-[10px] uppercase tracking-wider text-pink-500 font-bold bg-pink-50 px-2 py-0.5 rounded-full">
                  {item.category}
                </span>
                <h3 className="font-semibold text-stone-800 mt-1 truncate">{item.name}</h3>
                <p className="text-xs text-stone-400 truncate mt-0.5">{item.description}</p>
              </div>
              <button 
                onClick={(e) => {
                    e.stopPropagation();
                    setItemToDelete(item.id);
                }}
                className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-full text-stone-400 hover:text-red-500 shadow-sm transition-colors z-10 border border-stone-100"
                aria-label="Delete item"
              >
                <TrashIcon className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Custom Delete Confirmation Modal */}
      {itemToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-800/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-xs rounded-[2rem] p-6 shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
            <div className="w-12 h-12 bg-red-50 text-red-400 rounded-full flex items-center justify-center mb-4 mx-auto">
              <TrashIcon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-stone-800 text-center mb-2">Delete Item?</h3>
            <p className="text-stone-500 text-center text-sm mb-6 leading-relaxed">
              Are you sure you want to remove this from your collection? This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button 
                onClick={() => setItemToDelete(null)}
                className="flex-1 py-3 rounded-xl font-bold text-stone-500 bg-stone-100 hover:bg-stone-200 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                className="flex-1 py-3 rounded-xl font-bold text-white bg-red-400 hover:bg-red-500 shadow-lg shadow-red-100 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};