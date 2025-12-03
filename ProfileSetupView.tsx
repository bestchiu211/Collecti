import React, { useState } from 'react';
import { UserProfile } from '../types';
import { AvatarPicker } from './AvatarPicker';

interface ProfileSetupViewProps {
  initialUser: UserProfile;
  onComplete: (user: UserProfile) => void;
}

export const ProfileSetupView: React.FC<ProfileSetupViewProps> = ({ initialUser, onComplete }) => {
  const [name, setName] = useState(initialUser.name);
  const [nickname, setNickname] = useState(initialUser.nickname || '');
  const [avatarUrl, setAvatarUrl] = useState(initialUser.avatarUrl);

  const handleSubmit = () => {
    if (!name || !nickname) return;
    
    // Auto-add @ if missing
    const formattedNickname = nickname.startsWith('@') ? nickname : `@${nickname}`;

    onComplete({
      ...initialUser,
      name,
      nickname: formattedNickname,
      avatarUrl
    });
  };

  return (
    <div className="flex flex-col h-full bg-cream px-8 pt-12 animate-in slide-in-from-right duration-500">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-stone-800 mb-2">Create Your Profile</h1>
        <p className="text-stone-500">Let's set up your collector identity.</p>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="mb-8">
          <AvatarPicker 
            currentAvatar={avatarUrl} 
            onSelect={setAvatarUrl} 
          />
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-2 ml-1">Display Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white border border-stone-200 rounded-2xl p-4 text-stone-800 focus:outline-none focus:ring-2 focus:ring-pink-300"
              placeholder="e.g. Sarah J."
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-stone-700 mb-2 ml-1">Nickname (ID)</label>
            <input 
              type="text" 
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="w-full bg-white border border-stone-200 rounded-2xl p-4 text-stone-800 focus:outline-none focus:ring-2 focus:ring-pink-300"
              placeholder="e.g. @sarah_collects"
            />
            <p className="text-xs text-stone-400 mt-2 ml-1">This will be your unique handle.</p>
          </div>
        </div>
      </div>

      <div className="pb-12 pt-4">
        <button 
          onClick={handleSubmit}
          disabled={!name || !nickname}
          className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg shadow-pink-200 transition-all ${
            !name || !nickname ? 'bg-pink-200' : 'bg-pink-400 hover:bg-pink-500 active:scale-[0.98]'
          }`}
        >
          All Set!
        </button>
      </div>
    </div>
  );
};