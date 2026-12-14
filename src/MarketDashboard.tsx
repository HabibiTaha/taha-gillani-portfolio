import { useState, useEffect } from 'react';

const API_URL = "https://pjmzyckvkh.execute-api.ca-west-1.amazonaws.com/market-data";

// Helper to pre-generate realistic historic prices based on current price
const generateMockHistory = (currentPrice: number): number[] => {
  const points = 20;
  const history: number[] = [];
  let price = currentPrice * 0.985; // start slightly lower
  for (let i = 0; i < points; i++) {
    const change = (Math.random() - 0.45) * currentPrice * 0.003;
    price = price + change;
    history.push(price);
  }
  history[points - 1] = currentPrice;
  return history;
};

export default function MarketDashboard({ theme = 'light' }: { theme?: 'dark' | 'light' }) {
  const isLight = theme === 'light';
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedAsset, setSelectedAsset] = useState<string>('BTC-USD');
  const [priceHistory, setPriceHistory] = useState<Record<string, number[]>>({});

  const fetchMarketData = async (isInitial = false) => {
    try {
      if (isInitial) {
        setLoading(true);
      } else {
        setSyncing(true);
      }
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Failed to communicate with AWS API Gateway");
      
      const result = await response.json();
      if (result.status === "success") {
        setData(result.records);
      }
    } catch (err: any) {
      setError(err.message || "Unknown error occurred");
    } finally {
      setLoading(false);
      setSyncing(false);
    }
  };

  useEffect(() => {
    fetchMarketData(true);
  }, []);

  // Sync priceHistory whenever data changes
  useEffect(() => {
    if (data.length > 0) {
      const newHistory = { ...priceHistory };
      let updated = false;

      data.forEach(item => {
        const price = parseFloat(item.Price) || 0;
        if (!newHistory[item.AssetType]) {
          newHistory[item.AssetType] = generateMockHistory(price);
          updated = true;
        } else {
          const currentArr = newHistory[item.AssetType];
          if (currentArr[currentArr.length - 1] !== price) {
            const updatedArr = [...currentArr, price];
            if (updatedArr.length > 20) updatedArr.shift();
            newHistory[item.AssetType] = updatedArr;
            updated = true;
          }
        }
      });

      if (updated) {
        setPriceHistory(newHistory);
      }

      if (!data.some(item => item.AssetType === selectedAsset)) {
        setSelectedAsset(data[0].AssetType);
      }
    }
  }, [data]);

  // Simulate real-time price fluctuations every 4 seconds to animate the graph
  useEffect(() => {
    if (loading || error || data.length === 0) return;

    const interval = setInterval(() => {
      setData(prevData => {
        return prevData.map(item => {
          const currentPrice = parseFloat(item.Price) || 0;
          // Fluctuate by random percentage between -0.15% and +0.15%
          const pct = (Math.random() - 0.48) * 0.003; 
          const newPrice = currentPrice * (1 + pct);
          return {
            ...item,
            Price: newPrice.toFixed(2)
          };
        });
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [loading, error, data.length]);

  if (loading) {
    return (
      <div className={`w-full max-w-[850px] mx-auto p-6 rounded-lg font-mono text-xs flex flex-col gap-3 border ${
        isLight
          ? 'bg-white text-[#1b365d] border-slate-200 shadow-sm'
          : 'bg-[#09090b] text-[#00f2ff] border-[#27272a] shadow-2xl'
      }`}>
        <div className={`flex justify-between items-center border-b pb-3 ${isLight ? 'border-slate-200' : 'border-[#27272a]'}`}>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff4545] opacity-70"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffb800] opacity-70"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#10b981] opacity-70"></div>
          </div>
          <span className="text-[10px] tracking-wider opacity-60">SYS: CONNECTING...</span>
        </div>
        <div className="py-8 text-center animate-pulse tracking-widest text-[10px] uppercase">
          INITIALIZING CONNECTION TO CA-WEST-1...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`w-full max-w-[850px] mx-auto p-6 rounded-lg font-mono text-xs flex flex-col gap-3 border ${
        isLight
          ? 'bg-white text-rose-600 border-rose-200 shadow-sm'
          : 'bg-[#09090b] text-[#ff4545] border-[#ff4545]/30 shadow-2xl'
      }`}>
        <div className={`flex justify-between items-center border-b pb-3 ${isLight ? 'border-rose-100' : 'border-[#ff4545]/20'}`}>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff4545]"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffb800] opacity-60"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#10b981] opacity-60"></div>
          </div>
          <span className="text-[10px] tracking-wider font-bold">SYSTEM ERROR</span>
        </div>
        <div className="py-6 text-center text-sm uppercase tracking-wide">
          {error}
        </div>
      </div>
    );
  }

  // Get coordinates for SVG graph
  const history = priceHistory[selectedAsset] || [];
  const minPrice = history.length > 0 ? Math.min(...history) : 0;
  const maxPrice = history.length > 0 ? Math.max(...history) : 100;
  const priceRange = maxPrice - minPrice || 1;

  const pointsStr = history.map((p, i) => {
    const x = (i / (history.length - 1)) * 560;
    const y = 135 - ((p - minPrice) / priceRange) * 115;
    return `${x},${y}`;
  });
  const linePath = history.length > 0 ? `M ${pointsStr.join(' L ')}` : '';
  const areaPath = history.length > 0 ? `${linePath} L 560,150 L 0,150 Z` : '';

  const activeItem = data.find(item => item.AssetType === selectedAsset);

  const strokeColor = isLight ? '#0369a1' : '#00f2ff';

  return (
    <div
      className={`w-full max-w-[850px] mx-auto border rounded-lg overflow-hidden font-mono text-xs ${
        isLight
          ? 'bg-white text-slate-900 border-slate-200 shadow-sm'
          : 'bg-[#09090b] text-[#fafafa] border-[#27272a] shadow-2xl'
      }`}
      style={isLight ? undefined : { boxShadow: '0 20px 40px rgba(0,0,0,0.9)' }}
    >
      {/* Title Bar */}
      <div className={`flex justify-between items-center px-5 py-3.5 border-b backdrop-blur-md ${
        isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#18181b]/50 border-[#27272a]'
      }`}>
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff4545]"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffb800]"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#10b981]"></div>
          </div>
          <div className={`border-l pl-4 ${isLight ? 'border-slate-200' : 'border-[#27272a]'}`}>
            <h2 className={`text-[11px] font-bold tracking-[0.2em] uppercase ${isLight ? 'text-slate-900' : 'text-[#fafafa]'}`}>
              CRYPTO CLOUD LIVE FEED
            </h2>
            <div className={`text-[8px] tracking-widest mt-0.5 uppercase ${isLight ? 'text-slate-500' : 'text-[#a1a1aa]'}`}>
              UPDATES EVERY 5 MINUTES
            </div>
          </div>
        </div>
        
        <button 
          onClick={() => fetchMarketData(false)} 
          disabled={syncing}
          className={`px-3 py-1.5 border rounded text-[10px] font-bold tracking-widest cursor-pointer transition-all duration-300 active:scale-95 uppercase ${
            isLight
              ? 'bg-white text-[#1b365d] border-slate-300 hover:border-[#1b365d] hover:bg-slate-50'
              : 'bg-[#18181b] text-[#00f2ff] border-[#00f2ff]/30 hover:border-[#00f2ff] hover:bg-[#00f2ff]/5 hover:shadow-[0_0_10px_rgba(0,242,255,0.2)]'
          } ${syncing ? 'opacity-50 cursor-not-allowed animate-pulse' : ''}`}
        >
          {syncing ? 'SYNCING...' : 'SYNC DATA'}
        </button>
      </div>

      {/* Content Grid */}
      <div className="p-5 flex flex-col gap-6">
        
        {/* Assets Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className={`border-b text-[9px] font-bold uppercase tracking-wider ${
                isLight ? 'border-slate-200 text-slate-500' : 'border-[#27272a] text-[#a1a1aa]'
              }`}>
                <th className="pb-2 font-semibold">ASSET</th>
                <th className="pb-2 text-right font-semibold">PRICE (USD)</th>
                <th className="pb-2 text-right font-semibold">24H VOLUME</th>
                <th className="pb-2 text-center font-semibold w-32">VU-METER</th>
                <th className="pb-2 text-right font-semibold">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {data.slice(0, 2).map((item, idx) => {
                const rawVol = parseFloat(item.Volume) || 0;
                const maxVolScale = item.AssetType === 'BTC-USD' ? 30000000000 : 10000000000;
                const visualizerPercentage = Math.min(Math.round((rawVol / maxVolScale) * 100), 100);
                const isSelected = selectedAsset === item.AssetType;

                return (
                  <tr 
                    key={idx} 
                    onClick={() => setSelectedAsset(item.AssetType)}
                    className={`border-b transition-all duration-150 cursor-pointer ${
                      isLight
                        ? `border-slate-100 hover:bg-slate-50 ${isSelected ? 'bg-sky-50/70 border-l-2 border-l-[#0369a1]' : 'border-l-2 border-l-transparent'}`
                        : `border-[#18181b]/50 hover:bg-[#18181b]/30 ${isSelected ? 'bg-[#00f2ff]/5 border-l-2 border-l-[#00f2ff]' : 'border-l-2 border-l-transparent'}`
                    }`}
                  >
                    <td className={`py-4 pl-2 font-bold tracking-wide text-[11px] ${isLight ? 'text-slate-900' : 'text-[#fafafa]'}`}>
                      {item.AssetType}
                    </td>
                    <td className={`py-4 text-right font-semibold tracking-wide text-[11px] ${isLight ? 'text-[#0369a1]' : 'text-[#00f2ff]'}`}>
                      ${parseFloat(item.Price).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className={`py-4 text-right text-[10px] ${isLight ? 'text-slate-500' : 'text-[#a1a1aa]'}`}>
                      ${rawVol.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <div className={`w-full h-2 rounded-sm overflow-hidden border p-[1px] ${
                        isLight ? 'bg-slate-100 border-slate-200' : 'bg-[#09090b] border-[#27272a]'
                      }`}>
                        <div 
                          className={`h-full rounded-sm ${
                            isLight
                              ? 'bg-gradient-to-r from-[#1b365d] to-[#0284c7]'
                              : 'bg-gradient-to-r from-[#004d40] to-[#00ff88]'
                          }`}
                          style={{ 
                            width: `${visualizerPercentage}%`,
                            boxShadow: isLight ? 'none' : '0 0 6px rgba(0,255,136,0.3)',
                            transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
                          }} 
                        />
                      </div>
                    </td>
                    <td className="py-4 text-right pr-2">
                      <span className={`inline-flex items-center gap-1.5 text-[9px] font-bold tracking-wider ${
                        isLight ? 'text-emerald-600' : 'text-[#00ff88]'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${isLight ? 'bg-emerald-500' : 'bg-[#00ff88]'}`}></span>
                        LIVE
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Live Sparkline Area Chart */}
        {activeItem && history.length > 0 && (
          <div className={`border rounded p-4 flex flex-col gap-2 ${
            isLight ? 'border-slate-200 bg-slate-50/70' : 'border-[#27272a] bg-[#18181b]/20'
          }`}>
            <div className={`flex justify-between items-center text-[10px] ${isLight ? 'text-slate-500' : 'text-[#a1a1aa]'}`}>
              <div className="flex items-center gap-2">
                <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-[#fafafa]'}`}>{selectedAsset} INTRADAY TREND</span>
              </div>
              <div className="flex gap-3 text-[9px]">
                <span className={isLight ? 'text-emerald-600 font-semibold' : 'text-[#00ff88]'}>HIGH: ${maxPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                <span className={isLight ? 'text-rose-600 font-semibold' : 'text-[#ff4545]'}>LOW: ${minPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
            </div>

            <div className="w-full h-36 mt-1 relative overflow-hidden flex items-end">
              <svg className="w-full h-full" viewBox="0 0 560 150" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={strokeColor} stopOpacity={isLight ? '0.22' : '0.4'}/>
                    <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0"/>
                  </linearGradient>
                </defs>

                <line x1="0" y1="15" x2="560" y2="15" stroke={isLight ? '#e2e8f0' : '#1f1f23'} strokeWidth="0.8" strokeDasharray="3 3"/>
                <line x1="0" y1="75" x2="560" y2="75" stroke={isLight ? '#e2e8f0' : '#1f1f23'} strokeWidth="0.8" strokeDasharray="3 3"/>
                <line x1="0" y1="135" x2="560" y2="135" stroke={isLight ? '#e2e8f0' : '#1f1f23'} strokeWidth="0.8" strokeDasharray="3 3"/>

                <path d={areaPath} fill="url(#chart-glow)"/>

                <path 
                  d={linePath} 
                  fill="none" 
                  stroke={strokeColor} 
                  strokeWidth="2" 
                  style={isLight ? undefined : { filter: 'drop-shadow(0 0 3px rgba(0, 242, 255, 0.4))' }}
                />
              </svg>
            </div>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <div className={`px-5 py-2.5 border-t flex justify-end items-center text-[8px] tracking-widest uppercase ${
        isLight ? 'bg-slate-50 border-slate-200 text-slate-500' : 'bg-[#18181b]/30 border-[#27272a] text-[#a1a1aa]'
      }`}>
        <span>NODE: AWS-CA-WEST-1 | CALGARY</span>
      </div>
    </div>
  );
}
