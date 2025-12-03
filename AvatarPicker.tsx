import React, { useRef } from 'react';
import { CameraIcon } from './Icons';

interface AvatarPickerProps {
  currentAvatar: string;
  onSelect: (url: string) => void;
}

const PRESETS = [
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Bear&backgroundColor=ffdfbf',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Bunny&backgroundColor=ffd5dc',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=c0aede',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Ginger&backgroundColor=b6e3f4',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Missy&backgroundColor=ffdfbf',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Trouble&backgroundColor=ffd5dc',
];

export const AvatarPicker: React.FC<AvatarPickerProps> = ({ currentAvatar, onSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Current Large Display */}
      <div className="relative group mb-6">
        <div className="w-32 h-32 rounded-full bg-pink-100 p-1 overflow-hidden shadow-sm">
          <img src={currentAvatar} alt="Current Avatar" className="w-full h-full rounded-full object-cover border-4 border-white" />
        </div>
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="absolute bottom-1 right-1 bg-stone-800 text-white p-2 rounded-full shadow-lg hover:bg-stone-900 transition-colors"
        >
          <CameraIcon className="w-5 h-5" />
        </button>
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*" 
          onChange={handleFileChange}
        />
      </div>

      <p className="text-sm text-stone-500 mb-3 font-medium">Choose a preset:</p>
      
      {/* Preset Grid */}
      <div className="grid grid-cols-6 gap-2">
        {PRESETS.map((url, index) => (
          <button
            key={index}
            onClick={() => onSelect(url)}
            className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all hover:scale-110 ${
              currentAvatar === url ? 'border-pink-500 ring-2 ring-pink-200' : 'border-transparent hover:border-pink-300'
            }`}
          >
            <img src={url} alt={`Preset ${index}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};