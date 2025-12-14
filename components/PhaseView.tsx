import React from 'react';
import { PhaseData, ChecklistItem } from '../types';
import { Check, CheckCircle2 } from 'lucide-react';
import MoscowTool from './MoscowTool';
import PricingSimulator from './PricingSimulator';

interface PhaseViewProps {
  phase: PhaseData;
  completedItems: string[];
  toggleItem: (id: string) => void;
  nextPhase: () => void;
}

const PhaseView: React.FC<PhaseViewProps> = ({ phase, completedItems, toggleItem, nextPhase }) => {
  const Icon = phase.icon;
  const progress = Math.round((phase.checklist.filter(i => completedItems.includes(i.id)).length / phase.checklist.length) * 100);

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto pb-20">
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 bg-indigo-100 text-indigo-700 rounded-2xl">
            <Icon size={32} />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">{phase.title}</h2>
            <p className="text-slate-500 font-medium">{phase.subtitle}</p>
          </div>
        </div>
        <div className="prose prose-slate max-w-none bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-slate-600">
            <p className="text-lg leading-relaxed">{phase.content}</p>
        </div>
      </div>

      {/* Interactive Tools based on Phase */}
      {phase.id === 'phase2' && (
        <div className="mb-10">
            <MoscowTool />
            <PricingSimulator />
        </div>
      )}

      <div className="space-y-6">
        <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-800">Checklist สิ่งที่ต้องทำ</h3>
            <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                {progress}% Completed
            </span>
        </div>

        <div className="space-y-3">
          {phase.checklist.map((item) => {
            const isChecked = completedItems.includes(item.id);
            return (
              <div 
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className={`flex items-start gap-4 p-5 rounded-xl border transition-all cursor-pointer group ${
                  isChecked 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-md'
                }`}
              >
                <div className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  isChecked ? 'bg-green-500 border-green-500' : 'border-slate-300 group-hover:border-indigo-400'
                }`}>
                  {isChecked && <Check size={14} className="text-white" />}
                </div>
                <div>
                  <h4 className={`font-bold text-lg ${isChecked ? 'text-green-800 line-through decoration-green-800/30' : 'text-slate-800'}`}>
                    {item.text}
                  </h4>
                  {item.description && (
                    <p className={`text-sm mt-1 ${isChecked ? 'text-green-600' : 'text-slate-500'}`}>
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-12 flex justify-end">
        <button
            onClick={nextPhase}
            className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-indigo-300 transition-all transform hover:-translate-y-1 active:translate-y-0"
        >
            ไปต่อเลย ทาเคชิ! 🚀
        </button>
      </div>
    </div>
  );
};

export default PhaseView;