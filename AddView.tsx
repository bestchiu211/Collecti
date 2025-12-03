import React, { useState, useRef } from 'react';
import { SparklesIcon, XIcon } from './Icons';
import { analyzeImage } from '../services/geminiService';
import { CollectibleItem } from '../types';

interface AddViewProps {
  onAddItem: (item: Omit<CollectibleItem, 'id' | 'dateAdded'>) => void;
  onCancel: () => void;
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
          resolve(base64Str); // Fallback
      }
    };
    img.onerror = () => resolve(base64Str); // Fallback
  });
};

export const AddView: React.FC<AddViewProps> = ({ onAddItem, onCancel }) => {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [step, setStep] = useState<'upload' | 'details'>('upload');
  
  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const rawResult = reader.result as string;
        // Compress immediately
        const compressed = await compressImage(rawResult);
        setImage(compressed);
        analyzeUploadedImage(compressed);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeUploadedImage = async (base64: string) => {
    setIsAnalyzing(true);
    setStep('details');
    try {
      const metadata = await analyzeImage(base64);
      setName(metadata.name);
      setCategory(metadata.category);
      setDescription(metadata.description);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = () => {
    if (!image || !name) return;
    onAddItem({
      name,
      category,
      description,
      imageUrl: image
    });
  };

  return (
    <div className="flex flex-col h-full bg-cream relative z-20">
      {/* Top Bar */}
      <div className="flex justify-between items-center p-6 pt-12">
        <button onClick={onCancel} className="p-2 bg-white rounded-full text-stone-600 shadow-sm">
          <XIcon className="w-6 h-6" />
        </button>
        <h2 className="text-lg font-bold text-stone-800">Add Treasure</h2>
        <div className="w-10"></div> {/* Spacer */}
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24">
        {step === 'upload' && (
          <div 
            className="h-96 border-4 border-dashed border-stone-200 rounded-3xl flex flex-col items-center justify-center cursor-pointer hover:border-pink-300 transition-colors bg-white"
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange}
            />
            <div className="w-20 h-20 bg-pink-100 text-pink-400 rounded-full flex items-center justify-center mb-4">
              <span className="text-4xl font-light">+</span>
            </div>
            <p className="text-stone-500 font-medium">Tap to upload photo</p>
            <p className="text-xs text-stone-400 mt-2">Support: JPG, PNG</p>
          </div>
        )}

        {step === 'details' && image && (
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-500">
            {/* Image Preview & "BG Removal" Vis */}
            <div className="relative w-full aspect-square bg-white rounded-3xl shadow-sm mb-6 flex items-center justify-center overflow-hidden p-8 border border-stone-100">
               {/* Visual trick to simulate 'scanned' item */}
               <img 
                 src={image} 
                 alt="Preview" 
                 className={`max-h-full max-w-full object-contain transition-all duration-1000 ${isAnalyzing ? 'scale-95 opacity-80 blur-sm' : 'scale-100 opacity-100'}`} 
               />
               
               {isAnalyzing && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                   <div className="w-16 h-16 border-4 border-pink-300 border-t-transparent rounded-full animate-spin mb-4"></div>
                   <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full text-sm font-semibold text-pink-500 shadow-sm flex items-center gap-2">
                     <SparklesIcon className="w-4 h-4" />
                     Detecting & Removing Background...
                   </div>
                 </div>
               )}

               {!isAnalyzing && (
                 <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-stone-500 shadow-sm border border-stone-100">
                    Processed by AI
                 </div>
               )}
            </div>

            {/* Form */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-500 mb-1 ml-2">Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-stone-200 rounded-2xl p-4 text-stone-800 font-semibold focus:outline-none focus:ring-2 focus:ring-pink-300 placeholder:font-normal"
                  placeholder="e.g. Vintage Nike Air"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-500 mb-1 ml-2">Category</label>
                <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                  {['Sneakers', 'Doll', 'Figure', 'Bag', 'Art', 'Other'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                        category === cat 
                          ? 'bg-pink-300 text-white shadow-md shadow-pink-200' 
                          : 'bg-white text-stone-500 border border-stone-200 hover:bg-stone-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                {/* Fallback input if not in predefined list */}
                {!['Sneakers', 'Doll', 'Figure', 'Bag', 'Art', 'Other'].includes(category) && category && (
                    <input 
                    type="text" 
                    value={category} 
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full mt-2 bg-white border border-stone-200 rounded-2xl p-3 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-pink-300"
                    placeholder="Custom Category"
                    />
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-500 mb-1 ml-2">Description</label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-white border border-stone-200 rounded-2xl p-4 text-stone-600 focus:outline-none focus:ring-2 focus:ring-pink-300 h-24 resize-none"
                  placeholder="Describe your item..."
                />
              </div>

              <button 
                onClick={handleSubmit}
                disabled={isAnalyzing || !name}
                className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg shadow-pink-200 mt-4 transition-all ${
                  isAnalyzing || !name ? 'bg-pink-200 cursor-not-allowed' : 'bg-pink-300 hover:bg-pink-400 active:scale-[0.98]'
                }`}
              >
                Save to Collection
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};