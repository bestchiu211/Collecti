import React from 'react';
import { UserProfile, CollectibleItem } from '../types';
import { UserIcon } from './Icons';

interface FriendsViewProps {
  following: UserProfile[];
  suggested: UserProfile[];
  onVisitProfile: (userId: string) => void;
}

export const FriendsView: React.FC<FriendsViewProps> = ({ following, suggested, onVisitProfile }) => {
  return (
    <div className="flex flex-col h-full pt-12 pb-24 px-6 overflow-y-auto no-scrollbar">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-stone-800 mb-2">Friends</h1>
        <p className="text-stone-600">Discover collections from around the world.</p>
      </header>

      {/* Following Section */}
      {following.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4 ml-1">Following</h2>
          <div className="space-y-3">
            {following.map(friend => (
              <button 
                key={friend.id}
                onClick={() => onVisitProfile(friend.id)}
                className="w-full bg-white p-4 rounded-2xl flex items-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-pink-100 p-0.5 mr-4 overflow-hidden">
                  <img src={friend.avatarUrl} alt={friend.name} className="w-full h-full rounded-full object-cover" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-bold text-stone-800">{friend.name}</h3>
                  <p className="text-xs text-pink-400 font-medium">{friend.nickname}</p>
                </div>
                <div className="text-xs text-stone-400 font-semibold bg-stone-50 px-3 py-1 rounded-full">
                  Visit
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Suggested Section */}
      <div>
        <h2 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4 ml-1">Suggested for You</h2>
        <div className="space-y-3">
          {suggested.map(user => (
            <button 
              key={user.id}
              onClick={() => onVisitProfile(user.id)}
              className="w-full bg-white p-4 rounded-2xl flex items-center shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-full bg-stone-100 p-0.5 mr-4 overflow-hidden">
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full rounded-full object-cover" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-bold text-stone-800">{user.name}</h3>
                <p className="text-xs text-stone-400 font-medium">{user.nickname}</p>
              </div>
               <div className="text-xs text-pink-500 font-semibold bg-pink-50 px-3 py-1 rounded-full">
                  Check Profile
                </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};