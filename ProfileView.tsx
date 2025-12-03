import React, { useState } from 'react';
import { CollectibleItem, WishlistItem, UserProfile } from '../types';
import { EditIcon, ShareIcon, CheckIcon, EyeIcon } from './Icons';
import { AvatarPicker } from './AvatarPicker';

interface ProfileViewProps {
  user: UserProfile;
  items: CollectibleItem[];
  wishlist: WishlistItem[];
  onUpdateUser: (user: UserProfile) => void;
  onLogout: () => void;
  onPreviewPublic: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ user, items, wishlist, onUpdateUser, onLogout, onPreviewPublic }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editNickname, setEditNickname] = useState(user.nickname);
  const [editAvatar, setEditAvatar] = useState(user.avatarUrl);
  
  const [showCopiedToast, setShowCopiedToast] = useState(false);

  const totalValue = items.length * 150; // Mock value estimation
  const categories = items.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topCategory = Object.entries(categories).sort((a, b) => (b[1] as number) - (a[1] as number))[0]?.[0] || 'None';

  const handleSave = () => {
    // Ensure nickname starts with @
    const formattedNick = editNickname.startsWith('@') ? editNickname : `@${editNickname}`;
    
    onUpdateUser({
      ...user,
      name: editName,
      nickname: formattedNick,
      avatarUrl: editAvatar
    });
    setIsEditing(false);
  };

  const handleShare = () => {
    // Simulate copying a link
    const handle = user.nickname ? user.nickname.replace('@', '') : user.name.toLowerCase().replace(/\s+/g, '');
    const fakeLink = `https://collecti.app/u/${handle}`;
    navigator.clipboard.writeText(fakeLink).then(() => {
        setShowCopiedToast(true);
        setTimeout(() => setShowCopiedToast(false), 2000);
    });
  };

  return (
    <div className="flex flex-col h-full pt-12 pb-24 px-6 overflow-y-auto no-scrollbar relative">
       
       {/* Copied Toast */}
       <div className={`absolute top-4 left-1/2 transform -translate-x-1/2 bg-stone-800 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-lg transition-all duration-300 z-50 ${showCopiedToast ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'}`}>
          <CheckIcon className="w-4 h-4 text-green-400" />
          <span className="text-sm font-medium">Link Copied!</span>
       </div>

       <div className="flex justify-between items-center mb-2">
         {/* Preview Button */}
         {!isEditing && (
            <button 
                onClick={onPreviewPublic}
                className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-stone-100 text-stone-500 hover:text-pink-500 hover:border-pink-200 transition-colors"
            >
                <EyeIcon className="w-4 h-4" />
                <span className="text-xs font-semibold">Preview Public View</span>
            </button>
         )}
         {isEditing && <div></div>} {/* Spacer */}

         <div className="flex gap-2">
            {!isEditing && (
                <button 
                    onClick={handleShare}
                    className="p-2 rounded-full text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors"
                    title="Share Profile"
                >
                    <ShareIcon className="w-5 h-5" />
                </button>
            )}
            
            {isEditing ? (
                <div className="flex gap-2">
                     <button onClick={() => setIsEditing(false)} className="text-stone-400 font-semibold text-sm px-2">Cancel</button>
                     <button onClick={handleSave} className="bg-pink-400 text-white rounded-full px-4 py-1 text-sm font-bold shadow-md shadow-pink-200">Save</button>
                </div>
            ) : (
                <button onClick={() => {
                    setEditName(user.name);
                    setEditNickname(user.nickname);
                    setEditAvatar(user.avatarUrl);
                    setIsEditing(true);
                }} className="p-2 rounded-full text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors">
                <EditIcon className="w-5 h-5" />
                </button>
            )}
         </div>
       </div>

       <div className="flex flex-col items-center mb-8 mt-4">
         {isEditing ? (
            <AvatarPicker currentAvatar={editAvatar} onSelect={setEditAvatar} />
         ) : (
            <div className="relative group">
                <div className="w-24 h-24 rounded-full bg-pink-200 p-1 mb-4 overflow-hidden shadow-sm">
                    <img src={user.avatarUrl} alt="User" className="w-full h-full rounded-full object-cover border-4 border-white" />
                </div>
            </div>
         )}
         
         {isEditing ? (
             <div className="w-full max-w-xs space-y-3 mt-2">
                 <div className="text-left">
                    <label className="text-xs text-stone-400 font-bold ml-2">Display Name</label>
                    <input 
                        type="text" 
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full text-center text-lg font-bold text-stone-800 bg-white border border-stone-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                 </div>
                 <div className="text-left">
                    <label className="text-xs text-stone-400 font-bold ml-2">Nickname</label>
                    <input 
                        type="text" 
                        value={editNickname}
                        onChange={(e) => setEditNickname(e.target.value)}
                        className="w-full text-center text-sm font-medium text-pink-500 bg-white border border-stone-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                 </div>
             </div>
         ) : (
             <>
                <h2 className="text-2xl font-bold text-stone-800">{user.name}</h2>
                <p className="text-pink-400 font-medium text-sm">{user.nickname}</p>
             </>
         )}
       </div>

       <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-2xl text-center shadow-sm border border-stone-50">
             <span className="block text-2xl font-bold text-stone-800">{items.length}</span>
             <span className="text-[10px] text-stone-400 uppercase tracking-widest font-semibold mt-1">Items</span>
          </div>
          <div className="bg-white p-4 rounded-2xl text-center shadow-sm border border-stone-50">
             <span className="block text-2xl font-bold text-stone-800">{wishlist.length}</span>
             <span className="text-[10px] text-stone-400 uppercase tracking-widest font-semibold mt-1">Wishes</span>
          </div>
          <div className="bg-white p-4 rounded-2xl text-center shadow-sm border border-stone-50">
             <span className="block text-2xl font-bold text-stone-800">{wishlist.filter(w => w.isAcquired).length}</span>
             <span className="text-[10px] text-stone-400 uppercase tracking-widest font-semibold mt-1">Acquired</span>
          </div>
       </div>

       <div className="bg-white rounded-3xl p-6 shadow-sm mb-6 border border-stone-50">
         <h3 className="font-bold text-stone-800 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-pink-300 rounded-full"></span>
            Collection Stats
         </h3>
         <div className="space-y-4">
            <div className="flex justify-between items-center py-1 border-b border-stone-50 last:border-0">
                <span className="text-stone-500 text-sm">Top Category</span>
                <span className="font-semibold text-stone-800">{topCategory}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-stone-50 last:border-0">
                <span className="text-stone-500 text-sm">Est. Value</span>
                <span className="font-semibold text-stone-800">${totalValue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-stone-50 last:border-0">
                <span className="text-stone-500 text-sm">Member Since</span>
                <span className="font-semibold text-stone-800">Sep 2024</span>
            </div>
         </div>
       </div>

       <button 
         onClick={onLogout}
         className="w-full py-4 text-stone-400 font-medium text-sm hover:text-red-400 transition-colors"
       >
         Log Out
       </button>
    </div>
  );
};