import React, { useState } from 'react';
import { MoscowItem } from '../types';
import { Plus, Trash2, GripVertical } from 'lucide-react';

const MoscowTool: React.FC = () => {
  const [items, setItems] = useState<MoscowItem[]>([
    { id: '1', text: 'ระบบ Login/Register', category: 'must' },
    { id: '2', text: 'รับชำระเงินบัตรเครดิต', category: 'must' },
    { id: '3', text: 'Dark Mode', category: 'could' },
    { id: '4', text: 'Export PDF', category: 'should' },
  ]);
  const [newItemText, setNewItemText] = useState('');

  const addItem = () => {
    if (!newItemText.trim()) return;
    const newItem: MoscowItem = {
      id: Date.now().toString(),
      text: newItemText,
      category: 'must', // Default
    };
    setItems([...items, newItem]);
    setNewItemText('');
  };

  const moveItem = (id: string, category: MoscowItem['category']) => {
    setItems(items.map(item => item.id === id ? { ...item, category } : item));
  };

  const deleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const categories: { key: MoscowItem['category']; label: string; color: string; desc: string }[] = [
    { key: 'must', label: 'Must Have', color: 'bg-red-50 border-red-200 text-red-800', desc: 'ต้องมี ไม่งั้นใช้ไม่ได้' },
    { key: 'should', label: 'Should Have', color: 'bg-yellow-50 border-yellow-200 text-yellow-800', desc: 'ควรมี แต่รอได้' },
    { key: 'could', label: 'Could Have', color: 'bg-green-50 border-green-200 text-green-800', desc: 'มีก็ดี เก็บไว้ V.2' },
    { key: 'wont', label: "Won't Have", color: 'bg-slate-50 border-slate-200 text-slate-800', desc: 'ไม่ทำ ตัดทิ้งเลย' },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mt-6">
      <h3 className="text-lg font-bold text-slate-800 mb-2">🛠️ MoSCoW Prioritization Tool</h3>
      <p className="text-sm text-slate-600 mb-4">
        พิมพ์ฟีเจอร์แล้วจัดกลุ่มเพื่อหา <span className="font-bold text-indigo-600">MLP (Minimum Lovable Product)</span>
      </p>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newItemText}
          onChange={(e) => setNewItemText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addItem()}
          placeholder="เพิ่มฟีเจอร์ เช่น 'ระบบแจ้งเตือนทางไลน์'..."
          className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={addItem}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-1 font-medium"
        >
          <Plus size={18} /> เพิ่ม
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <div key={cat.key} className={`rounded-lg border-t-4 p-4 min-h-[200px] ${cat.color.replace('border-', 'border-t-') /* custom logic for top border only */ } bg-white shadow-sm border border-slate-200`}>
             <div className={`border-b-2 pb-2 mb-3 ${cat.key === 'must' ? 'border-red-100' : cat.key === 'should' ? 'border-yellow-100' : cat.key === 'could' ? 'border-green-100' : 'border-slate-100'}`}>
                <h4 className="font-bold text-sm uppercase tracking-wider">{cat.label}</h4>
                <span className="text-xs opacity-70">{cat.desc}</span>
             </div>
            
            <div className="space-y-2">
              {items.filter(i => i.category === cat.key).map(item => (
                <div key={item.id} className="group bg-white border border-slate-200 p-2 rounded shadow-sm text-sm relative hover:border-indigo-300 transition-colors">
                  <div className="flex justify-between items-start">
                    <span className="text-slate-700 pr-6">{item.text}</span>
                    <button onClick={() => deleteItem(item.id)} className="text-slate-400 hover:text-red-500">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  
                  {/* Move controls */}
                  <div className="flex gap-1 mt-2 pt-2 border-t border-slate-50 opacity-0 group-hover:opacity-100 transition-opacity">
                    {categories.map(c => (
                      <button
                        key={c.key}
                        onClick={() => moveItem(item.id, c.key)}
                        className={`w-4 h-4 rounded-full border ${item.category === c.key ? 'ring-2 ring-offset-1 ring-slate-400' : ''} ${
                          c.key === 'must' ? 'bg-red-400' : 
                          c.key === 'should' ? 'bg-yellow-400' : 
                          c.key === 'could' ? 'bg-green-400' : 'bg-slate-400'
                        }`}
                        title={`Move to ${c.label}`}
                      />
                    ))}
                  </div>
                </div>
              ))}
              {items.filter(i => i.category === cat.key).length === 0 && (
                <div className="text-center py-4 text-xs text-slate-400 border-2 border-dashed border-slate-100 rounded">
                  ลากหรือย้ายมาที่นี่
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoscowTool;