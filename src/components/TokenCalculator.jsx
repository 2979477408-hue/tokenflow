import React, { useState, useMemo } from 'react';
import { estimateTokens, estimateCost, getModelList, getModelConfig, getModelPricing, tokenToCredits } from '../utils/tokenizer';

const PRESET_TEXTS = {
  empty: '',
  code: `function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[0];
  const left = arr.slice(1).filter(x => x < pivot);
  const right = arr.slice(1).filter(x => x >= pivot);
  return [...quickSort(left), pivot, ...quickSort(right)];
}`,
  chinese: `人工智能技术正在深刻改变软件开发的范式。从代码自动补全到智能代码审查，从自动化测试到持续集成优化，AI 已经渗透到软件工程的每一个环节。开发者需要掌握与 AI 协作的新技能，包括提示词工程、模型选择策略、Token 预算管理等。`,
  mixed: `请帮我实现一个 React 组件，用于展示用户仪表盘数据。组件需要包含：
1. 用户头像和基本信息
2. 最近活动的图表展示 (使用 recharts)
3. 数据加载状态和错误处理
4. 响应式布局支持

请使用 TypeScript 编写，遵循 React Hooks 最佳实践。`,
};

export default function TokenCalculator() {
  const [text, setText] = useState('');
  const [modelId, setModelId] = useState('mimo-v2.5');
  const [outputTokens, setOutputTokens] = useState(0);
  const [conversations, setConversations] = useState(10);

  const models = getModelList();
  const config = getModelConfig(modelId);
  const pricing = getModelPricing(modelId);

  const inputTokens = useMemo(() => {
    if (!text.trim()) return 0;
    return estimateTokens(text, modelId);
  }, [text, modelId]);

  const totalTokens = inputTokens + outputTokens;
  const cost = estimateCost(inputTokens, outputTokens, modelId);
  const credits = tokenToCredits(totalTokens * conversations);

  const handlePreset = (key) => {
    setText(PRESET_TEXTS[key]);
  };

  return (
    <div>
      <div className="card">
        <div className="card-title">📝 输入文本</div>
        <div className="select-row">
          <label>快速填充：</label>
          {Object.entries(PRESET_TEXTS).filter(([k]) => k !== 'empty').map(([key]) => (
            <button key={key} className="btn btn-sm btn-secondary" onClick={() => handlePreset(key)}>
              {key === 'code' ? '代码示例' : key === 'chinese' ? '中文示例' : '混合示例'}
            </button>
          ))}
          {text && (
            <button className="btn btn-sm btn-secondary" onClick={() => setText('')}>清空</button>
          )}
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="在此粘贴或输入文本，将自动计算 Token 数量..."
        />
      </div>

      <div className="card">
        <div className="card-title">⚙️ 模型与参数设置</div>
        <div className="select-row">
          <label>选择模型：</label>
          <select value={modelId} onChange={(e) => setModelId(e.target.value)}>
            {models.map(m => (
              <option key={m.id} value={m.id}>{m.provider} — {m.name}</option>
            ))}
          </select>
        </div>
        <div className="select-row">
          <label>预估输出 Token：</label>
          <input
            type="range"
            min="0"
            max="8000"
            step="100"
            value={outputTokens}
            onChange={(e) => setOutputTokens(Number(e.target.value))}
            style={{ flex: 1, maxWidth: 200 }}
          />
          <span style={{ fontSize: 14, fontWeight: 600 }}>{outputTokens.toLocaleString()}</span>
        </div>
        <div className="select-row">
          <label>预估对话轮数（日）：</label>
          <input
            type="number"
            min="1"
            max="1000"
            value={conversations}
            onChange={(e) => setConversations(Number(e.target.value))}
            style={{ width: 70, padding: '6px 10px', border: '1px solid var(--border)', borderRadius: 8, fontSize: 14 }}
          />
        </div>
      </div>

      {text.trim() && (
        <div className="card">
          <div className="card-title">📊 计算结果</div>
          <div className="stat-grid">
            <div className="stat-item info">
              <div className="stat-value">{inputTokens.toLocaleString()}</div>
              <div className="stat-label">输入 Token</div>
            </div>
            <div className="stat-item info">
              <div className="stat-value">{outputTokens.toLocaleString()}</div>
              <div className="stat-label">预估输出 Token</div>
            </div>
            <div className="stat-item accent">
              <div className="stat-value">{totalTokens.toLocaleString()}</div>
              <div className="stat-label">单次总 Token</div>
            </div>
            <div className="stat-item warning">
              <div className="stat-value">¥{cost}</div>
              <div className="stat-label">单次预估费用</div>
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
              <span>每日预估 ({conversations} 轮对话)</span>
              <span style={{ fontWeight: 600 }}>{(totalTokens * conversations).toLocaleString()} Tokens</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill accent"
                style={{ width: `${Math.min(100, credits.percentOfPlan * 10)}%` }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 11, color: 'var(--muted)' }}>
              <span>占 MiMo Max Plan 16 亿 Credits 的 {credits.percentOfPlan}%</span>
              <span>需 {credits.creditsNeeded.toLocaleString()} Credits/日</span>
            </div>
          </div>

          {modelId.startsWith('mimo') && (
            <div className="alert alert-success" style={{ marginTop: 16, marginBottom: 0 }}>
              🎉 MiMo Orbit 免费额度覆盖此用量！Max Plan 提供 16 亿 Credits，足够每日高强度开发使用。
            </div>
          )}
        </div>
      )}

      <div className="card">
        <div className="card-title">💰 模型价格参考 (CNY / 百万 Token)</div>
        <div className="model-grid">
          {models.map(m => {
            const p = getModelPricing(m.id);
            return (
              <div key={m.id} className={`model-card ${m.id === modelId ? 'selected' : ''}`} onClick={() => setModelId(m.id)}>
                <div className="model-provider">{m.provider}</div>
                <div className="model-name">{m.name}</div>
                <div className="model-price">
                  {p.note ? p.note : `入 ¥${p.input} / 出 ¥${p.output}`}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
