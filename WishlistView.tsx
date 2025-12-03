import React, { useState, useRef } from 'react';
import { WishlistItem } from '../types';
import { PlusIcon, HeartIcon, CameraIcon, XIcon, TrashIcon } from './Icons';

interface WishlistViewProps {
  items: WishlistItem[];
  onAddWish: (item: Omit<WishlistItem, 'id'>) => void;
  onToggleAcquired: (id: string) => void;
  onDeleteWish: (id: string) => void;
}

// Helper to compress image
const compressImage = (base64Str: string, maxWidth = 800, quality = 0.6) => {
    return new Promise<string>((resolve) => {
      const img = new Image();
      img.src = base64Str;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
  
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
  
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL('image/jpeg', quality));
        } else {
            resolve(base64Str);
        }
      };
      img.onerror = () => resolve(base64Str);
    });
};

export const WishlistView: React.FC<WishlistViewProps> = ({ items, onAddWish, onToggleAcquired, onDeleteWish }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newNote, setNewNote] = useState('');
  const [newImage, setNewImage] = useState<string | null>(null);
  
  // State for deletion modal
  const [wishToDelete, setWishToDelete] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const raw = reader.result as string;
        const compressed = await compressImage(raw);
        setNewImage(compressed);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdd = () => {
    if (!newName) return;
    onAddWish({
      name: newName,
      note: newNote,
      imageUrl: newImage || undefined,
      isAcquired: false
    });
    setNewName('');
    setNewNote('');
    setNewImage(null);
    setIsAdding(false);
  };

  const handleCancel = () => {
      setNewName('');
      setNewNote('');
      setNewImage(null);
      setIsAdding(false);
  };

  const confirmDelete = () => {
      if (wishToDelete) {
          onDeleteWish(wishToDelete);
          setWishToDelete(null);
      }
  };

  return (
    <div className="flex flex-col h-full pt-12 pb-24 px-6 overflow-y-auto no-scrollbar relative">
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-stone-800 mb-2">Wishlist</h1>
          <p className="text-stone-600">Dream it, then get it.</p>
        </div>
      </header>

      {/* Add New Wish Widget */}
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-stone-100 mb-6 transition-all duration-300">
        {!isAdding ? (
          <button 
            onClick={() => setIsAdding(true)}
            className="w-full flex items-center justify-between text-stone-500 hover:text-pink-400 transition-colors"
          >
            <span className="font-medium">Add a new wish...</span>
            <div className="bg-pink-50 p-2 rounded-full text-pink-300">
              <PlusIcon className="w-5 h-5" />
            </div>
          </button>
        ) : (
          <div className="animate-in fade-in slide-in-from-top-2">
            <div className="flex gap-4 mb-4">
                {/* Image Upload Trigger */}
                <button 
                    onClick={() => fileInputRef.current?.click()}
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 border-dashed transition-all overflow-hidden ${newImage ? 'border-pink-300' : 'border-stone-200 hover:border-pink-300 bg-stone-50'}`}
                >
                    {newImage ? (
                        <img src={newImage} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                        <CameraIcon className="w-6 h-6 text-stone-400" />
                    )}
                </button>
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleFileChange}
                />

                <div className="flex-1">
                    <input 
                    autoFocus
                    type="text" 
                    placeholder="What do you want?" 
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full text-lg font-bold text-stone-800 placeholder-stone-300 border-none focus:ring-0 p-0 mb-2 bg-transparent"
                    />
                    <input 
                    type="text" 
                    placeholder="Add a note (price, url...)" 
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    className="w-full text-sm text-stone-500 placeholder-stone-300 border-none focus:ring-0 p-0 bg-transparent"
                    />
                </div>
            </div>

            {newImage && (
                <button 
                    onClick={() => setNewImage(null)}
                    className="text-xs text-red-400 font-medium mb-3 flex items-center gap-1 hover:text-red-500"
                >
                    <XIcon className="w-3 h-3" /> Remove image
                </button>
            )}

            <div className="flex gap-3 pt-2 border-t border-stone-50">
              <button 
                onClick={handleAdd}
                className="flex-1 bg-pink-300 text-white py-2 rounded-xl font-semibold text-sm hover:bg-pink-400 shadow-md shadow-pink-100"
              >
                Add Wish
              </button>
              <button 
                onClick={handleCancel}
                className="px-4 py-2 text-stone-400 text-sm hover:text-stone-600 font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-3">
        {items.map(item => (
          <div 
            key={item.id} 
            className={`group flex items-center p-3 rounded-2xl transition-all border border-transparent ${
              item.isAcquired ? 'bg-stone-50 opacity-60' : 'bg-white shadow-sm hover:shadow-md hover:border-pink-100'
            }`}
          >
            <button 
              onClick={() => onToggleAcquired(item.id)}
              className={`w-6 h-6 shrink-0 rounded-full border-2 flex items-center justify-center mr-4 transition-colors ${
                item.isAcquired ? 'bg-pink-300 border-pink-300' : 'border-stone-300 hover:border-pink-300'
              }`}
            >
              {item.isAcquired && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7"/></svg>}
            </button>

            {/* Thumbnail Display */}
            {item.imageUrl && (
                <div className={`w-12 h-12 shrink-0 rounded-xl bg-stone-100 mr-3 overflow-hidden border border-stone-100 ${item.isAcquired ? 'grayscale' : ''}`}>
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                </div>
            )}

            <div className="flex-1 min-w-0 pr-2">
              <h3 className={`font-semibold text-stone-800 truncate ${item.isAcquired ? 'line-through text-stone-500' : ''}`}>
                {item.name}
              </h3>
              {item.note && <p className="text-xs text-stone-400 truncate">{item.note}</p>}
            </div>
            
            <div className="flex items-center gap-1 pl-2">
                {!item.isAcquired && (
                    <HeartIcon className="w-5 h-5 shrink-0 text-pink-200 fill-pink-50 mr-1" />
                )}
                <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        setWishToDelete(item.id);
                    }}
                    className="p-2 text-stone-300 hover:text-red-400 transition-colors"
                    title="Delete wish"
                >
                    <TrashIcon className="w-4 h-4" />
                </button>
            </div>
          </div>
        ))}
        {items.length === 0 && !isAdding && (
             <div className="text-center text-stone-400 py-10">
                 Your wishlist is empty.
             </div>
        )}
      </div>

      {/* Custom Delete Confirmation Modal */}
      {wishToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-800/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-xs rounded-[2rem] p-6 shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
            <div className="w-12 h-12 bg-red-50 text-red-400 rounded-full flex items-center justify-center mb-4 mx-auto">
              <TrashIcon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-stone-800 text-center mb-2">Delete Wish?</h3>
            <p className="text-stone-500 text-center text-sm mb-6 leading-relaxed">
              Remove this from your list?
            </p>
            <div className="flex gap-3">
              <button 
                onClick={() => setWishToDelete(null)}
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