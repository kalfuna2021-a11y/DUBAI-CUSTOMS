import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

export const GoldPriceTicker: React.FC<{ isEn: boolean }> = ({ isEn }) => {
  // Realistic UAE Gold Prices (AED per gram)
  const [prices, setPrices] = useState({
    '24K': 295.50,
    '22K': 273.75,
    '21K': 261.50,
    '18K': 224.25,
  });
  
  const [trend, setTrend] = useState<'up' | 'down'>('up');

  // Simulate live price fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      const change = (Math.random() * 0.5) - 0.25; // Random fluctuation between -0.25 and +0.25
      setTrend(change >= 0 ? 'up' : 'down');
      
      setPrices(prev => ({
        '24K': Number((prev['24K'] + change).toFixed(2)),
        '22K': Number((prev['22K'] + change * 0.9).toFixed(2)),
        '21K': Number((prev['21K'] + change * 0.85).toFixed(2)),
        '18K': Number((prev['18K'] + change * 0.75).toFixed(2)),
      }));
    }, 5000); // Update every 5 seconds for "live" feel

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-gradient-to-r from-[#050505] via-[#0A1747] to-[#050505] border-b border-white/10 overflow-hidden flex items-center h-12 relative z-[900] shadow-md">
      <div className="bg-gradient-to-r from-[#C9A24D] to-[#d4b36a] text-[#050505] px-6 h-full flex items-center justify-center font-black text-[11px] uppercase tracking-widest shrink-0 z-10 shadow-[5px_0_15px_rgba(0,0,0,0.5)]">
        <Activity size={16} className="mr-2 animate-pulse" />
        {isEn ? "Live Gold Prices (AED/g)" : "أسعار الذهب المباشرة (درهم/جرام)"}
      </div>
      
      <div className="flex-1 overflow-hidden relative">
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none"></div>
        <div className="flex animate-marquee whitespace-nowrap items-center h-full">
          {/* Duplicate for seamless scrolling */}
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-10 px-10">
              {Object.entries(prices).map(([karat, price]) => (
                <div key={karat} className="flex items-center gap-3 bg-white/5 px-4 py-1.5 rounded-full border border-white/5">
                  <span className="text-[#C9A24D] text-[12px] font-black tracking-wider">{karat}</span>
                  <span className={`text-sm font-black tracking-wider ${trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {price.toFixed(2)}
                  </span>
                  {trend === 'up' ? (
                    <TrendingUp size={14} className="text-emerald-400" />
                  ) : (
                    <TrendingDown size={14} className="text-red-400" />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
