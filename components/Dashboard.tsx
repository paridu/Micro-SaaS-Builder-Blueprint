import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { PHASES } from '../constants';
import { ChecklistItem } from '../types';
import { Trophy, ArrowRight, CheckCircle2, Rocket, Lightbulb } from 'lucide-react';

interface DashboardProps {
  completedItems: string[];
  onChangeView: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ completedItems, onChangeView }) => {
  const totalTasks = PHASES.reduce((acc, phase) => acc + phase.checklist.length, 0);
  const completedCount = completedItems.length;
  const progress = Math.round((completedCount / totalTasks) * 100);

  const data = [
    { name: 'Completed', value: completedCount },
    { name: 'Remaining', value: totalTasks - completedCount },
  ];

  const COLORS = ['#4f46e5', '#e2e8f0'];

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-8">
      {/* Welcome / Progress Header */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-3xl font-bold text-slate-900">สวัสดี Founder! 👋</h2>
          <p className="text-slate-500">
            "ก้าวแรกมันยากที่สุด แต่พอก้าวไปแล้ว ก้าวต่อไปมันจะง่ายขึ้นเรื่อยๆ"
          </p>
          <div className="pt-2">
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${
                progress === 0 ? 'bg-slate-100 text-slate-600 border-slate-200' :
                progress < 100 ? 'bg-indigo-50 text-indigo-700 border-indigo-100' : 
                'bg-green-50 text-green-700 border-green-100'
            }`}>
              สถานะ: {progress === 0 ? 'รอการเริ่มต้น...' : progress < 100 ? 'กำลังลุย 🔥' : 'สุดยอด! สำเร็จแล้ว 🎉'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-6 mt-6 md:mt-0">
          <div className="text-right hidden md:block">
            <div className="text-3xl font-bold text-indigo-600">{progress}%</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider">Progress</div>
          </div>
          <div className="w-32 h-32 relative">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={50}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  startAngle={90}
                  endAngle={-270}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <Trophy className={progress === 100 ? 'text-yellow-500' : 'text-slate-300'} size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Beginner Tip / Demo Prompt */}
      {completedCount === 0 && (
         <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 flex flex-col md:flex-row items-start gap-4 animate-fade-in">
            <div className="p-3 bg-yellow-100 rounded-full text-yellow-700 shrink-0">
                <Lightbulb size={24} />
            </div>
            <div>
                <h3 className="font-bold text-yellow-900 text-lg">เพิ่งเคยใช้งานใช่ไหม?</h3>
                <p className="text-yellow-800/80 mb-3">
                    ถ้าคุณยังไม่แน่ใจว่าจะเริ่มยังไง ลองกดปุ่ม <strong>"โหลดตัวอย่าง Demo"</strong> ที่เมนูด้านซ้าย (หรือด้านล่างในมือถือ) 
                    เพื่อดูตัวอย่างความคืบหน้าของโปรเจกต์ หรือเริ่มคลิกที่ <strong>Phase 1</strong> ด้านล่างเพื่อเริ่มเช็คลิสต์ข้อแรกได้เลย!
                </p>
            </div>
         </div>
      )}

      {/* Phase Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PHASES.map((phase, index) => {
            const phaseTasks = phase.checklist;
            const phaseCompleted = phaseTasks.filter(t => completedItems.includes(t.id)).length;
            const isComplete = phaseCompleted === phaseTasks.length;
            const isActive = !isComplete && (index === 0 || PHASES[index - 1].checklist.every(t => completedItems.includes(t.id)));
            
            return (
                <div 
                    key={phase.id} 
                    className={`bg-white rounded-xl p-6 border transition-all duration-200 cursor-pointer ${
                        isComplete ? 'border-green-200 bg-green-50/30' : 
                        isActive ? 'border-indigo-400 shadow-md ring-1 ring-indigo-100' :
                        'border-slate-200 hover:border-indigo-300 hover:shadow-sm opacity-90 hover:opacity-100'
                    }`}
                    onClick={() => onChangeView(phase.id)}
                >
                    <div className="flex justify-between items-start mb-4">
                        <div className={`p-3 rounded-lg ${isComplete ? 'bg-green-100 text-green-600' : isActive ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
                            <phase.icon size={24} />
                        </div>
                        <div className="text-xs font-mono text-slate-400">
                            {phaseCompleted}/{phaseTasks.length}
                        </div>
                    </div>
                    
                    <h3 className={`font-bold mb-1 ${isActive ? 'text-indigo-700' : 'text-slate-900'}`}>{phase.title.split(':')[0]}</h3>
                    <p className="text-sm text-slate-500 mb-4 h-10 line-clamp-2">{phase.subtitle} - {phase.title.split(':')[1]}</p>

                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-4">
                        <div 
                            className={`h-full rounded-full ${isComplete ? 'bg-green-500' : 'bg-indigo-500'}`} 
                            style={{ width: `${(phaseCompleted / phaseTasks.length) * 100}%` }}
                        ></div>
                    </div>

                    <button className={`text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all ${isComplete ? 'text-green-600' : isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
                        {isComplete ? 'ทบทวน' : isActive ? 'ทำตอนนี้เลย' : 'ดูรายละเอียด'} <ArrowRight size={16} />
                    </button>
                </div>
            )
        })}
      </div>
      
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">อยากสร้าง SaaS ให้ไวขึ้น?</h3>
            <p className="text-blue-100 mb-6 max-w-lg">
                ทดลองใช้ Toh-Framework ได้เลย สร้าง MVP ได้ใน 3-5 วัน ด้วยโครงสร้างที่เตรียมไว้ให้แล้ว
            </p>
            <div className="flex flex-wrap gap-4">
                <a 
                    href="https://tohframework.dev/th" 
                    target="_blank" 
                    rel="noreferrer"
                    className="bg-white text-indigo-700 px-6 py-2 rounded-lg font-bold hover:bg-blue-50 transition-colors"
                >
                    ดู Toh-Framework
                </a>
                <a 
                    href="https://github.com/wasintoh/toh-framework" 
                    target="_blank" 
                    rel="noreferrer"
                    className="bg-indigo-800/50 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-800 transition-colors backdrop-blur-sm"
                >
                    GitHub
                </a>
            </div>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
            <Rocket size={300} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;