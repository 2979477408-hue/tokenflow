import React, { useState } from 'react';
import Header from './components/Header';
import TokenCalculator from './components/TokenCalculator';
import PromptOptimizer from './components/PromptOptimizer';
import UsageDashboard from './components/UsageDashboard';
import ModelArena from './components/ModelArena';

const TABS = [
  { id: 'calculator', label: 'Token 计算器', icon: '🔢' },
  { id: 'optimizer', label: 'Prompt 优化器', icon: '⚡' },
  { id: 'dashboard', label: '用量仪表盘', icon: '📊' },
  { id: 'arena', label: '模型竞技场', icon: '🏟️' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('calculator');

  return (
    <div className="app">
      <Header />
      <nav className="tab-nav">
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </nav>
      <main className="main-content">
        {activeTab === 'calculator' && <TokenCalculator />}
        {activeTab === 'optimizer' && <PromptOptimizer />}
        {activeTab === 'dashboard' && <UsageDashboard />}
        {activeTab === 'arena' && <ModelArena />}
      </main>
      <footer className="app-footer">
        <p>Built with Claude Code · Powered by AI · For Xiaomi MiMo Orbit Program</p>
      </footer>
    </div>
  );
}
