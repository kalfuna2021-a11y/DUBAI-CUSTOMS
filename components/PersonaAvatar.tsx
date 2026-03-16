import React, { useState, useEffect } from 'react';
import { Upload } from 'lucide-react';
import { PersonaType } from '../types';
import { PERSONAS } from '../constants';

interface PersonaAvatarProps {
  type: PersonaType;
  className?: string;
  imgClassName?: string;
}

export const PersonaAvatar: React.FC<PersonaAvatarProps> = ({ type, className = "", imgClassName = "w-full h-full object-contain" }) => {
  const defaultAvatar = PERSONAS[type].avatar;
  const storageKey = `custom_avatar_${type}`;
  
  const [customAvatar, setCustomAvatar] = useState<string | null>(() => {
    return localStorage.getItem(storageKey) || null;
  });

  useEffect(() => {
    const handleStorageChange = () => {
      setCustomAvatar(localStorage.getItem(storageKey));
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener(`avatar_updated_${type}`, handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener(`avatar_updated_${type}`, handleStorageChange);
    };
  }, [type, storageKey]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        try {
          localStorage.setItem(storageKey, base64String);
          setCustomAvatar(base64String);
          window.dispatchEvent(new Event(`avatar_updated_${type}`));
        } catch (error) {
          console.error("Failed to save avatar to localStorage", error);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className={`relative group overflow-hidden ${className}`}>
      <img src={customAvatar || defaultAvatar} alt="Persona" className={imgClassName} />
      
      {/* Upload Overlay */}
      <label 
        className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity backdrop-blur-sm z-50"
        onClick={(e) => e.stopPropagation()}
      >
        <Upload size={24} className="text-white" />
        <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
      </label>
    </div>
  );
};
