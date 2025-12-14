import React, { useState, useEffect } from 'react';
import { DollarSign } from 'lucide-react';

const PricingSimulator: React.FC = () => {
  const [baseValue, setBaseValue] = useState<number>(10000); // Value saved per month
  const [currency, setCurrency] = useState<'THB' | 'USD'>('THB');

  const tiers = {
    starter: Math.round(baseValue * 0.03), // ~3% of value
    pro: Math.round(baseValue * 0.1),      // ~10% of value
    enterprise: Math.round(baseValue * 0.3) // ~30% of value
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('th-TH', { 
        style: 'currency', 
        currency: currency,
        maximumFractionDigits: 0 
    }).format(price);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-6 rounded-xl shadow-lg mt-6">
      <div className="flex items-center justify-between mb-6">
        <div>
            <h3 className="text-lg font-bold flex items-center gap-2">
            <DollarSign className="text-yellow-400" /> 
            Value-Based Pricing Calculator
            </h3>
            <p className="text-indigo-200 text-sm mt-1">
            "อย่าตั้งราคาตามต้นทุน ให้ตั้งตามคุณค่าที่ลูกค้าได้รับ"
            </p>
        </div>
        <div className="bg-slate-800 p-1 rounded-lg flex text-xs">
            <button 
                onClick={() => setCurrency('THB')}
                className={`px-3 py-1 rounded ${currency === 'THB' ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-white'}`}
            >THB</button>
            <button 
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 rounded ${currency === 'USD' ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-white'}`}
            >USD</button>
        </div>
      </div>

      <div className="mb-8 bg-white/10 p-4 rounded-lg">
        <label className="block text-sm font-medium text-indigo-200 mb-2">
          SaaS ของคุณช่วยลูกค้าประหยัดเงินหรือสร้างรายได้เพิ่มได้เท่าไหร่ต่อเดือน?
        </label>
        <div className="flex items-center gap-2">
            <input
            type="range"
            min={currency === 'THB' ? 1000 : 100}
            max={currency === 'THB' ? 100000 : 10000}
            step={currency === 'THB' ? 1000 : 100}
            value={baseValue}
            onChange={(e) => setBaseValue(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-400"
            />
            <div className="min-w-[120px] text-right font-mono font-bold text-xl text-yellow-400">
                {formatPrice(baseValue)}
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Starter */}
        <div className="bg-slate-800 p-5 rounded-lg border border-slate-700 relative overflow-hidden group hover:border-indigo-500 transition-colors">
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20">
                <DollarSign size={40} />
            </div>
          <h4 className="text-slate-400 text-sm uppercase tracking-wider font-bold">Starter</h4>
          <p className="text-xs text-slate-500 mb-4">สำหรับคนเริ่มต้น</p>
          <div className="text-3xl font-bold text-white mb-2">{formatPrice(tiers.starter)}<span className="text-sm font-normal text-slate-400">/เดือน</span></div>
          <ul className="text-xs text-indigo-200 space-y-1">
            <li>• Feature จำกัด</li>
            <li>• Support พื้นฐาน</li>
          </ul>
        </div>

        {/* Pro */}
        <div className="bg-indigo-600 p-5 rounded-lg border border-indigo-400 relative shadow-xl transform scale-105 z-10">
          <div className="absolute top-0 right-0 bg-yellow-400 text-indigo-900 text-[10px] font-bold px-2 py-1 rounded-bl-lg">
            POPULAR
          </div>
          <h4 className="text-indigo-200 text-sm uppercase tracking-wider font-bold">Pro</h4>
          <p className="text-xs text-indigo-100 mb-4">สำหรับธุรกิจที่โตแล้ว</p>
          <div className="text-3xl font-bold text-white mb-2">{formatPrice(tiers.pro)}<span className="text-sm font-normal text-indigo-200">/เดือน</span></div>
          <ul className="text-xs text-white space-y-1">
            <li>• All Features</li>
            <li>• Priority Support</li>
            <li>• No Branding</li>
          </ul>
        </div>

        {/* Enterprise */}
        <div className="bg-slate-800 p-5 rounded-lg border border-slate-700 relative overflow-hidden group hover:border-indigo-500 transition-colors">
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20">
                <DollarSign size={40} />
            </div>
          <h4 className="text-slate-400 text-sm uppercase tracking-wider font-bold">Enterprise</h4>
          <p className="text-xs text-slate-500 mb-4">สำหรับองค์กรใหญ่</p>
          <div className="text-3xl font-bold text-white mb-2">{formatPrice(tiers.enterprise)}<span className="text-sm font-normal text-slate-400">/เดือน</span></div>
          <ul className="text-xs text-indigo-200 space-y-1">
            <li>• Custom Limit</li>
            <li>• Dedicated Manager</li>
            <li>• SLA 99.9%</li>
          </ul>
        </div>
      </div>
      
      <div className="text-center mt-6 text-xs text-slate-400 italic">
        * ราคานี้คำนวณจาก ~3%, ~10% และ ~30% ของ Value ที่ลูกค้าได้รับ (ตัวเลขสมมติเพื่อเป็นแนวทาง)
      </div>
    </div>
  );
};

export default PricingSimulator;