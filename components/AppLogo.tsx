
import React, { useState, useEffect } from 'react';
import { Upload } from 'lucide-react';

interface AppLogoProps {
  className?: string;
  size?: number;
}

export const AppLogo: React.FC<AppLogoProps> = ({ className = "", size = 48 }) => {
  const [customLogo, setCustomLogo] = useState<string | null>(() => {
    return localStorage.getItem('custom_app_logo') || null;
  });

  useEffect(() => {
    const handleStorageChange = () => {
      setCustomLogo(localStorage.getItem('custom_app_logo'));
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('custom_logo_updated', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('custom_logo_updated', handleStorageChange);
    };
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        try {
          localStorage.setItem('custom_app_logo', base64String);
          setCustomLogo(base64String);
          window.dispatchEvent(new Event('custom_logo_updated'));
        } catch (error) {
          console.error("Failed to save logo to localStorage", error);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div 
      className={`relative flex items-center justify-center transition-all duration-700 group ${className}`}
      style={{ width: size, height: size }}
    >
      {customLogo ? (
        <img src={customLogo} alt="App Logo" className="w-full h-full object-contain drop-shadow-2xl" />
      ) : (
        <svg
          viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-2xl"
      >
        {/* Outer Glow Ring */}
        <circle
          cx="50"
          cy="50"
          r="48"
          stroke="#C9A24D"
          strokeWidth="0.5"
          strokeDasharray="4 4"
          className="animate-spin-slow opacity-20"
        />

        {/* Main Shield Shape - Inspired by Dubai Customs Seal */}
        <path
          d="M50 2L92 25V65C92 82 75 95 50 98C25 95 8 82 8 65V25L50 2Z"
          fill="white"
          stroke="#0B2C3D"
          strokeWidth="2"
        />
        
        {/* Inner Border */}
        <path
          d="M50 6L88 27V63C88 78 73 90 50 93C27 90 12 78 12 63V27L50 6Z"
          stroke="#C9A24D"
          strokeWidth="1"
          fill="transparent"
          opacity="0.5"
        />

        {/* The Anchor - Re-designed for elegance */}
        <g transform="translate(50, 52)">
          {/* Vertical Shaft */}
          <rect x="-2.5" y="-25" width="5" height="40" rx="2.5" fill="#0B2C3D" />
          
          {/* Crossbar */}
          <rect x="-12" y="-18" width="24" height="4" rx="2" fill="#0B2C3D" />
          
          {/* Top Ring */}
          <circle cx="0" cy="-28" r="6" stroke="#0B2C3D" strokeWidth="3" fill="white" />
          <circle cx="0" cy="-28" r="2" fill="#1FA4A9" className="animate-pulse" />

          {/* Curved Flukes */}
          <path
            d="M-22 -2C-22 12 -12 22 0 22C12 22 22 12 22 -2"
            stroke="#0B2C3D"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          
          {/* Arrow Tips */}
          <path d="M-22 -2L-26 4M-22 -2L-18 4" stroke="#0B2C3D" strokeWidth="3" strokeLinecap="round" />
          <path d="M22 -2L18 4M22 -2L26 4" stroke="#0B2C3D" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* AI Circuitry Overlay - Subtle Tech Layer */}
        <path
          d="M20 30L35 45M80 30L65 45M20 70L35 55M80 70L65 55"
          stroke="#1FA4A9"
          strokeWidth="0.5"
          strokeLinecap="round"
          opacity="0.4"
        />
        
        {/* Central Core Pulse */}
        <circle cx="50" cy="52" r="4" fill="#1FA4A9" className="animate-ping opacity-20" />
        <circle cx="50" cy="52" r="2" fill="#1FA4A9" />

      </svg>
      )}
      
      {customLogo ? null : (
        <style>{`
          .animate-spin-slow {
            animation: spin 30s linear infinite;
          }
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      )}

      {/* Upload Overlay */}
      <label 
        className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity backdrop-blur-sm z-50"
        onClick={(e) => e.stopPropagation()}
      >
        <Upload size={size * 0.3} className="text-white" />
        <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
      </label>
    </div>
  );
};
