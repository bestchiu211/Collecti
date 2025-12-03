import React, { useState, useEffect } from 'react';
import { ViewState, CollectibleItem, WishlistItem, UserProfile } from './types';
import { InventoryView } from './components/InventoryView';
import { AddView } from './components/AddView';
import { WishlistView } from './components/WishlistView';
import { ProfileView } from './components/ProfileView';
import { PublicProfileView } from './components/PublicProfileView';
import { AuthView } from './components/AuthView';
import { ProfileSetupView } from './components/ProfileSetupView';
import { FriendsView } from './components/FriendsView';
import { BoxIcon, PlusIcon, HeartIcon, UserIcon, UsersIcon } from './components/Icons';

// --- MOCK DATABASE ---
const MOCK_USERS: Array<{ user: UserProfile, items: CollectibleItem[], wishlist: WishlistItem[] }> = [
  {
    user: {
      id: 'user_1',
      name: 'Emma Chen',
      nickname: '@emmacollects',
      email: 'emma@test.com',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ginger&backgroundColor=b6e3f4',
      following: []
    },
    items: [
      { id: 'm1', name: 'Sonny Angel HIPPERS', category: 'Doll', description: 'Harvest Series', imageUrl: 'https://m.media-amazon.com/images/I/51-2Q-6q3AL._AC_UF894,1000_QL80_.jpg', dateAdded: 1 },
      { id: 'm2', name: 'Labubu Macaron', category: 'Doll', description: 'The Monsters', imageUrl: 'https://popmart.com.au/cdn/shop/files/1_f801657c-2e65-4f32-9c76-5868f057861b.jpg?v=1706692866', dateAdded: 2 }
    ],
    wishlist: [
      { id: 'w1', name: 'Molly Space 100%', note: 'Need the hidden edition', isAcquired: false },
      { id: 'w2', name: 'Crybaby Powerpuff', note: 'Full box set', isAcquired: false }
    ]
  },
  {
    user: {
      id: 'user_2',
      name: 'Liam Miller',
      nickname: '@kicks_liam',
      email: 'liam@test.com',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=c0aede',
      following: []
    },
    items: [
      { id: 'm3', name: 'Jordan 1 Chicago', category: 'Sneakers', description: '2015 Release', imageUrl: 'https://image.goat.com/transform/v1/attachments/product_template_pictures/images/078/842/703/original/555088_101.png', dateAdded: 3 }
    ],
    wishlist: [
      { id: 'w3', name: 'Travis Scott Lows', note: 'Reverse Mocha', isAcquired: false }
    ]
  },
  {
    user: {
      id: 'user_3',
      name: 'Sofia R.',
      nickname: '@sofi_style',
      email: 'sofia@test.com',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Annie&backgroundColor=ffd5dc',
      following: []
    },
    items: [],
    wishlist: [
      { id: 'w4', name: 'Jellycat Amuseable', note: 'Croissant Large', isAcquired: false },
      { id: 'w5', name: 'Sonny Angel Cat Life', note: 'Looking for Tabby', isAcquired: false }
    ]
  }
];

const App = () => {
  // Load initial state from LocalStorage or use defaults
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
        const saved = localStorage.getItem('collecti_user');
        return saved ? JSON.parse(saved) : null;
    } catch(e) { return null; }
  });

  const [currentView, setCurrentView] = useState<ViewState>('inventory');
  
  // State for viewing other profiles
  const [visitingFriendId, setVisitingFriendId] = useState<string | null>(null);
  
  const [items, setItems] = useState<CollectibleItem[]>(() => {
    try {
        const saved = localStorage.getItem('collecti_items');
        return saved ? JSON.parse(saved) : []; 
    } catch(e) { return []; }
  });

  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    try {
        const saved = localStorage.getItem('collecti_wishlist');
        return saved ? JSON.parse(saved) : [];
    } catch(e) { return []; }
  });

  // Helper for safe storage
  const saveToStorage = (key: string, data: any) => {
      try {
          localStorage.setItem(key, JSON.stringify(data));
      } catch (e) {
          console.error("Storage limit exceeded or error", e);
          alert("Storage full! Please delete some items or images to save new ones.");
      }
  };

  // Save to LocalStorage whenever state changes
  useEffect(() => {
    if (user) {
      saveToStorage('collecti_user', user);
    } else {
      localStorage.removeItem('collecti_user');
    }
  }, [user]);

  useEffect(() => {
    saveToStorage('collecti_items', items);
  }, [items]);

  useEffect(() => {
    saveToStorage('collecti_wishlist', wishlist);
  }, [wishlist]);

  // Strict check: if user is logged in but has no name, FORCE them to setup
  // This prevents refresh bugs where they skip onboarding
  useEffect(() => {
      if (user && !user.name && currentView !== 'profile-setup') {
          setCurrentView('profile-setup');
      }
  }, [user, currentView]);

  const handleLogin = () => {
    // Start fresh local user
    const newUser: UserProfile = {
      id: 'local_user_' + Date.now(),
      name: '', // Empty name triggers setup flow
      nickname: '',
      email: '', // No email needed for local
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bear&backgroundColor=ffdfbf',
      following: []
    };
    setUser(newUser);
    setCurrentView('profile-setup');
  };

  const handleProfileSetupComplete = (completeUser: UserProfile) => {
    setUser(completeUser);
    setCurrentView('inventory');
  };

  const handleUpdateUser = (updatedUser: UserProfile) => {
    setUser(updatedUser);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('inventory');
    setVisitingFriendId(null);
  };

  const handleAddItem = (newItem: Omit<CollectibleItem, 'id' | 'dateAdded'>) => {
    const item: CollectibleItem = {
      ...newItem,
      id: Math.random().toString(36).substr(2, 9),
      dateAdded: Date.now()
    };
    setItems([item, ...items]);
    setCurrentView('inventory');
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  const handleAddWish = (newWish: Omit<WishlistItem, 'id'>) => {
    setWishlist([{ ...newWish, id: Math.random().toString(36).substr(2, 9) }, ...wishlist]);
  };

  const handleToggleWish = (id: string) => {
    setWishlist(wishlist.map(w => w.id === id ? { ...w, isAcquired: !w.isAcquired } : w));
  };
  
  const handleDeleteWish = (id: string) => {
    setWishlist(wishlist.filter(w => w.id !== id));
  };

  // --- SOCIAL ACTIONS ---

  const handleVisitProfile = (friendId: string) => {
    setVisitingFriendId(friendId);
    setCurrentView('visiting-profile');
  };

  const handleToggleFollow = (friendId: string) => {
    if (!user) return;
    
    const isFollowing = user.following.includes(friendId);
    let newFollowing;
    
    if (isFollowing) {
      newFollowing = user.following.filter(id => id !== friendId);
    } else {
      newFollowing = [...user.following, friendId];
    }
    
    setUser({ ...user, following: newFollowing });
  };

  // --- RENDER LOGIC ---

  if (!user) {
    return <AuthView onLogin={handleLogin} />;
  }

  // If user exists but hasn't completed setup (no name), show setup
  if (currentView === 'profile-setup') {
      return (
        <div className="flex justify-center min-h-screen bg-stone-200 font-sans">
            <div className="w-full max-w-md bg-cream h-[100dvh] relative shadow-2xl overflow-hidden flex flex-col">
                <ProfileSetupView initialUser={user} onComplete={handleProfileSetupComplete} />
            </div>
        </div>
      );
  }

  // Helper to get friend data
  const getFriendData = (id: string | null) => {
    if(!id) return null;
    return MOCK_USERS.find(u => u.user.id === id);
  };

  const visitingFriendData = getFriendData(visitingFriendId);
  const followingUsers = MOCK_USERS.filter(u => user.following.includes(u.user.id)).map(u => u.user);
  const suggestedUsers = MOCK_USERS.filter(u => !user.following.includes(u.user.id)).map(u => u.user);

  return (
    <div className="flex justify-center min-h-screen bg-stone-200 font-sans">
      {/* Mobile Container Limit */}
      <div className="w-full max-w-md bg-cream h-[100dvh] relative shadow-2xl overflow-hidden flex flex-col">
        
        {/* Main Content Area */}
        <main className="flex-1 relative overflow-hidden">
          {currentView === 'inventory' && (
            <div className="animate-in fade-in duration-300 h-full">
                <InventoryView items={items} onDeleteItem={handleDeleteItem} />
            </div>
          )}
          {currentView === 'add' && (
             <div className="absolute inset-0 z-50 bg-cream h-full">
                <AddView onAddItem={handleAddItem} onCancel={() => setCurrentView('inventory')} />
             </div>
          )}
          {currentView === 'wishlist' && (
            <div className="animate-in fade-in duration-300 h-full">
                <WishlistView 
                  items={wishlist} 
                  onAddWish={handleAddWish} 
                  onToggleAcquired={handleToggleWish}
                  onDeleteWish={handleDeleteWish}
                />
            </div>
          )}
          {currentView === 'friends' && (
             <div className="animate-in fade-in duration-300 h-full">
                <FriendsView 
                  following={followingUsers} 
                  suggested={suggestedUsers} 
                  onVisitProfile={handleVisitProfile} 
                />
             </div>
          )}
          {currentView === 'profile' && (
            <div className="animate-in fade-in duration-300 h-full">
                <ProfileView 
                  user={user}
                  items={items} 
                  wishlist={wishlist} 
                  onUpdateUser={handleUpdateUser}
                  onLogout={handleLogout}
                  onPreviewPublic={() => setCurrentView('public-profile')}
                />
            </div>
          )}
          {currentView === 'public-profile' && (
             <div className="absolute inset-0 z-50 bg-cream h-full animate-in slide-in-from-right duration-300">
                <PublicProfileView 
                  user={user}
                  items={items}
                  wishlist={wishlist}
                  onBack={() => setCurrentView('profile')}
                  isOwner={true}
                />
             </div>
          )}
          {currentView === 'visiting-profile' && visitingFriendData && (
             <div className="absolute inset-0 z-50 bg-cream h-full animate-in slide-in-from-right duration-300">
                <PublicProfileView 
                  user={visitingFriendData.user}
                  items={visitingFriendData.items}
                  wishlist={visitingFriendData.wishlist}
                  onBack={() => setCurrentView('friends')}
                  isFollowing={user.following.includes(visitingFriendData.user.id)}
                  onToggleFollow={handleToggleFollow}
                  isOwner={false}
                />
             </div>
          )}
        </main>

        {/* Bottom Navigation Bar */}
        {currentView !== 'add' && currentView !== 'public-profile' && currentView !== 'visiting-profile' && (
          <nav className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-stone-100 px-4 py-3 pb-8 flex justify-between items-end z-10">
            <button 
              onClick={() => setCurrentView('inventory')}
              className={`flex flex-col items-center gap-1 transition-all ${currentView === 'inventory' ? 'text-stone-800 scale-105' : 'text-stone-400 hover:text-stone-600'}`}
            >
              <BoxIcon className={`w-6 h-6 ${currentView === 'inventory' ? 'stroke-2' : 'stroke-[1.5]'}`} />
              <span className="text-[10px] font-medium">Warehouse</span>
            </button>

            <button 
              onClick={() => setCurrentView('wishlist')}
              className={`flex flex-col items-center gap-1 transition-all ${currentView === 'wishlist' ? 'text-stone-800 scale-105' : 'text-stone-400 hover:text-stone-600'}`}
            >
              <HeartIcon className={`w-6 h-6 ${currentView === 'wishlist' ? 'stroke-2' : 'stroke-[1.5]'}`} />
              <span className="text-[10px] font-medium">Wishlist</span>
            </button>

            <button 
              onClick={() => setCurrentView('add')}
              className="flex flex-col items-center gap-1 group text-stone-400 hover:text-stone-600"
            >
              <div className="w-12 h-10 bg-stone-800 text-cream rounded-xl flex items-center justify-center shadow-lg shadow-stone-200 transition-transform active:scale-95 group-hover:bg-stone-900">
                <PlusIcon className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-medium opacity-0">Add</span>
            </button>

            <button 
              onClick={() => setCurrentView('friends')}
              className={`flex flex-col items-center gap-1 transition-all ${currentView === 'friends' ? 'text-stone-800 scale-105' : 'text-stone-400 hover:text-stone-600'}`}
            >
              <UsersIcon className={`w-6 h-6 ${currentView === 'friends' ? 'stroke-2' : 'stroke-[1.5]'}`} />
              <span className="text-[10px] font-medium">Friends</span>
            </button>

            <button 
              onClick={() => setCurrentView('profile')}
              className={`flex flex-col items-center gap-1 transition-all ${currentView === 'profile' ? 'text-stone-800 scale-105' : 'text-stone-400 hover:text-stone-600'}`}
            >
              <UserIcon className={`w-6 h-6 ${currentView === 'profile' ? 'stroke-2' : 'stroke-[1.5]'}`} />
              <span className="text-[10px] font-medium">Account</span>
            </button>
          </nav>
        )}
      </div>
    </div>
  );
};

export default App;