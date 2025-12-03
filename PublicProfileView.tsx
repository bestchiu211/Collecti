import React, { useState } from 'react';
import { CollectibleItem, UserProfile, WishlistItem } from '../types';
import { ArrowLeftIcon, HeartIcon, BoxIcon, LockIcon } from './Icons';

interface PublicProfileViewProps {
  user: UserProfile;
  items: CollectibleItem[];
  wishlist?: WishlistItem[];
  onBack: () => void;
  isFollowing?: boolean;
  onToggleFollow?: (id: string) => void;
  isOwner?: boolean; // If true, it's a preview of my own profile
}

export const PublicProfileView: React.FC<PublicProfileViewProps> = ({ 
  user, 
  items, 
  wishlist = [], 
  onBack,
  isFollowing = false,
  onToggleFollow,
  isOwner = false
}) => {
  const [activeTab, setActiveTab] = useState<'collection' | 'wishlist'>('collection');

  return (
    <div className="flex flex-col h-full bg-cream relative z-20">
      {/* Top Bar */}
      <div className="flex justify-between items-center p-6 pt-12 sticky top-0 bg-cream/90 backdrop-blur z-10">
        <button 
          onClick={onBack} 
          className="flex items-center gap-2 text-stone-500 hover:text-stone-800 transition-colors"
        >
          <ArrowLeftIcon className="w-5 h-5" />
          <span className="text-sm font-semibold">Back</span>
        </button>
        <span className="text-xs font-bold tracking-widest text-pink-400 uppercase">
          {isOwner ? 'Preview' : 'Profile'}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24 no-scrollbar">
        {/* Profile Header */}
        <div className="flex flex-col items-center mb-8">
           <div className="w-28 h-28 rounded-full bg-pink-200 p-1 mb-4 overflow-hidden shadow-md">
               <img src={user.avatarUrl} alt={user.name} className="w-full h-full rounded-full object-cover border-4 border-white" />
           </div>
           
           <h2 className="text-3xl font-bold text-stone-800 mb-1">{user.name}</h2>
           <p className="text-stone-400 text-sm font-medium mb-6">{user.nickname}</p>

           {!isOwner && onToggleFollow && (
              <div className="flex gap-4 w-full max-w-xs">
                  <button 
                    onClick={() => onToggleFollow(user.id)}
                    className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all active:scale-95 ${
                        isFollowing 
                        ? 'bg-stone-200 text-stone-600' 
                        : 'bg-stone-800 text-white shadow-lg shadow-stone-200'
                    }`}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
              </div>
           )}
        </div>

        {/* Stats Strip */}
        <div className="flex justify-center gap-12 border-y border-stone-200 py-6 mb-8">
            <div className="text-center">
                <span className="block text-xl font-bold text-stone-800">{items.length}</span>
                <span className="text-xs text-stone-400 uppercase tracking-wide">Items</span>
            </div>
            <div className="text-center">
                <span className="block text-xl font-bold text-stone-800">{wishlist.length}</span>
                <span className="text-xs text-stone-400 uppercase tracking-wide">Wishes</span>
            </div>
        </div>

        {/* Tabs */}
        <div className="flex p-1 bg-stone-100 rounded-xl mb-6">
            <button 
                onClick={() => setActiveTab('collection')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${
                    activeTab === 'collection' ? 'bg-white text-stone-800 shadow-sm' : 'text-stone-400'
                }`}
            >
                <BoxIcon className="w-4 h-4" />
                Collection
            </button>
            <button 
                onClick={() => setActiveTab('wishlist')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${
                    activeTab === 'wishlist' ? 'bg-white text-stone-800 shadow-sm' : 'text-stone-400'
                }`}
            >
                <HeartIcon className="w-4 h-4" />
                Wishlist
            </button>
        </div>

        {/* Content Area */}
        {activeTab === 'collection' ? (
             <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
             {items.map(item => (
                 <div key={item.id} className="bg-white rounded-3xl p-3 shadow-sm relative">
                 <div className="aspect-square rounded-2xl bg-stone-50 mb-3 overflow-hidden">
                     <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                 </div>
                 <div className="px-1">
                     <span className="text-[10px] uppercase tracking-wider text-stone-400 font-bold">
                     {item.category}
                     </span>
                     <h3 className="font-semibold text-stone-800 mt-1 truncate">{item.name}</h3>
                 </div>
                 </div>
             ))}
             {items.length === 0 && (
                 <div className="col-span-2 text-center text-stone-400 py-10">
                    No items in collection.
                 </div>
             )}
             </div>
        ) : (
            <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
                {wishlist.map(item => (
                <div key={item.id} className={`flex items-center p-3 rounded-2xl bg-white shadow-sm border border-transparent ${item.isAcquired ? 'opacity-60' : ''}`}>
                    <div className={`w-8 h-8 shrink-0 rounded-full border-2 flex items-center justify-center mr-4 ${item.isAcquired ? 'bg-pink-300 border-pink-300' : 'border-stone-200'}`}>
                        {item.isAcquired ? (
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7"/></svg>
                        ) : (
                            <LockIcon className="w-4 h-4 text-stone-300" />
                        )}
                    </div>
                    
                    {/* Public Wishlist Thumbnail */}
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
                </div>
                ))}
                 {wishlist.length === 0 && (
                     <div className="text-center text-stone-400 py-10">
                        No items in wishlist.
                     </div>
                 )}
            </div>
        )}

      </div>
    </div>
  );
};