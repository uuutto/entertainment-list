import React, { useState, useEffect } from 'react';
import { Gamepad2, BookOpen, Tv, Clapperboard, Plus, Trash2, CheckCircle2, Circle, Trophy } from 'lucide-react';

const CATEGORIES = [
  { id: 'game', label: '游戏', icon: Gamepad2, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200', btn: 'hover:bg-purple-100' },
  { id: 'novel', label: '小说', icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', btn: 'hover:bg-blue-100' },
  { id: 'anime', label: '动漫', icon: Tv, color: 'text-pink-600', bg: 'bg-pink-50', border: 'border-pink-200', btn: 'hover:bg-pink-100' },
  { id: 'movie', label: '电影', icon: Clapperboard, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', btn: 'hover:bg-orange-100' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('game');
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedItems = localStorage.getItem('entertainment_list');
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    } else {
      // Default initial data example
      setItems([
        { id: 1, text: '黑神话：悟空', category: 'game', completed: false },
        { id: 2, text: '三体', category: 'novel', completed: true },
        { id: 3, text: '葬送的芙莉莲', category: 'anime', completed: false },
      ]);
    }
  }, []);

  // Save to LocalStorage whenever items change
  useEffect(() => {
    localStorage.setItem('entertainment_list', JSON.stringify(items));
  }, [items]);

  const activeCategory = CATEGORIES.find(c => c.id === activeTab);

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newItem = {
      id: Date.now(),
      text: inputValue.trim(),
      category: activeTab,
      completed: false
    };

    setItems([newItem, ...items]);
    setInputValue('');
  };

  const toggleItem = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const currentItems = items.filter(item => item.category === activeTab);
  const activeItemsList = currentItems.filter(i => !i.completed);
  const completedItemsList = currentItems.filter(i => i.completed);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-slate-800">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <Trophy size={20} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              我的娱乐清单
            </h1>
          </div>
          <span className="text-xs text-gray-400 font-medium bg-gray-100 px-2 py-1 rounded-full">
            Local Storage Enabled
          </span>
        </div>
        
        {/* Category Tabs - Scrollable on mobile */}
        <div className="max-w-md mx-auto px-4 pb-2 overflow-x-auto no-scrollbar">
          <div className="flex space-x-2 pb-2">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap
                    ${isActive 
                      ? `${cat.bg} ${cat.color} ring-2 ring-offset-1 ring-transparent shadow-sm` 
                      : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-100'}
                  `}
                >
                  <Icon size={16} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-md w-full mx-auto p-4">
        
        {/* Input Area */}
        <form onSubmit={handleAddItem} className="mb-6 relative">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={`添加想${activeTab === 'game' ? '玩' : '看'}的${activeCategory.label}...`}
            className={`w-full p-4 pr-12 rounded-2xl border-2 outline-none transition-all shadow-sm focus:shadow-md
              ${activeCategory.border} focus:${activeCategory.border.replace('200', '400')}
            `}
          />
          <button 
            type="submit"
            disabled={!inputValue.trim()}
            className={`absolute right-2 top-2 bottom-2 aspect-square rounded-xl flex items-center justify-center transition-colors
              ${inputValue.trim() 
                ? `${activeCategory.color.replace('text', 'bg')} text-white` 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'}
            `}
          >
            <Plus size={24} />
          </button>
        </form>

        {/* Task Lists */}
        <div className="space-y-6">
          
          {/* Active Items */}
          <div className="space-y-3">
            {activeItemsList.length === 0 && completedItemsList.length === 0 && (
              <div className="text-center py-10 opacity-50">
                <activeCategory.icon size={48} className="mx-auto mb-2 text-gray-300" />
                <p className="text-gray-400">还没有计划，加点什么吧？</p>
              </div>
            )}
            
            {activeItemsList.map(item => (
              <div 
                key={item.id} 
                className="group bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3 transition-all hover:shadow-md"
              >
                <button 
                  onClick={() => toggleItem(item.id)}
                  className="text-gray-300 hover:text-green-500 transition-colors"
                >
                  <Circle size={24} strokeWidth={2} />
                </button>
                <span className="flex-1 font-medium text-gray-700">{item.text}</span>
                <button 
                  onClick={() => deleteItem(item.id)}
                  className="text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all p-2 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          {/* Completed Items */}
          {completedItemsList.length > 0 && (
            <div className="pt-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-1">
                已完成 / 已看完 ({completedItemsList.length})
              </h3>
              <div className="space-y-2 opacity-60 hover:opacity-100 transition-opacity">
                {completedItemsList.map(item => (
                  <div 
                    key={item.id} 
                    className="bg-gray-50 p-3 rounded-lg border border-transparent flex items-center gap-3"
                  >
                    <button 
                      onClick={() => toggleItem(item.id)}
                      className="text-green-500"
                    >
                      <CheckCircle2 size={20} />
                    </button>
                    <span className="flex-1 text-gray-500 line-through text-sm">{item.text}</span>
                    <button 
                      onClick={() => deleteItem(item.id)}
                      className="text-gray-300 hover:text-red-400 p-1 hover:bg-gray-200 rounded"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}