import React, { useState, useMemo } from 'react';
import { getStrategies, applyStrategy, applyAllStrategies } from '../utils/optimizer';
import { estimateTokens } from '../utils/tokenizer';

const SAMPLE_PROMPT = `请帮我分析一下这个项目的代码结构，然后生成一份详细的 README 文档。

具体来说，我需要你：
1. 首先分析项目的目录结构，了解各个文件夹和文件的作用
2. 然后分析主要的源代码文件，理解核心业务逻辑
3. 接着分析依赖关系，了解使用了哪些第三方库
4. 最后基于以上分析，生成一份完整的 README 文档

另外，如果可能的话，请你在分析过程中给出一些优化建议。
非常感谢你的帮助！如果你有任何问题，请随时告诉我。`;

export default function PromptOptimizer() {
  const [input, setInput] = useState('');
  const [activeStrategies, setActiveStrategies] = useState(new Set(['remove-redundancy', 'merge-sentences', 'use-abbrev']));
  const [modelId, setModelId] = useState('mimo-v2.5');

  const strategies = getStrategies();

  const toggleStrategy = (id) => {
    setActiveStrategies(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const optimized = useMemo(() => {
    if (!input.trim()) return '';
    let result = input;
    for (const id of activeStrategies) {
      result = applyStrategy(result, id);
    }
    return result;
  }, [input, activeStrategies]);

  const origTokens = useMemo(() => estimateTokens(input, modelId), [input, modelId]);
  const optTokens = useMemo(() => estimateTokens(optimized, modelId), [optimized, modelId]);

  const savedTokens = origTokens - optTokens;
  const savingsPercent = origTokens > 0 ? ((savedTokens / origTokens) * 100).toFixed(1) : 0;
  const dailySaving = savedTokens * 50; // assume 50 convos/day

  return (
    <div>
      <div className="alert alert-info">
        💡 <strong>提示词优化</strong> — 通过多种策略减少不必要的 Token 消耗，每年可节省数百万 Token。
        选择策略后自动生效，结果实时预览。
      </div>

      <div className="card">
        <div className="card-title">🎯 选择优化策略</div>
        <div className="strategy-tags">
          {strategies.map(s => (
            <button
              key={s.id}
              className={`strategy-tag ${activeStrategies.has(s.id) ? 'active' : ''}`}
              onClick={() => toggleStrategy(s.id)}
              title={s.description}
            >
              {s.icon} {s.name}
            </button>
          ))}
          <button
            className="btn btn-sm btn-secondary"
            onClick={() => setActiveStrategies(new Set(strategies.map(s => s.id)))}
          >
            全选
          </button>
          <button
            className="btn btn-sm btn-secondary"
            onClick={() => setActiveStrategies(new Set())}
          >
            全不选
          </button>
        </div>
      </div>

      <div className="compare-grid">
        <div className="compare-pane">
          <h4>📝 原始提示词 ({origTokens.toLocaleString()} tokens)</h4>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={SAMPLE_PROMPT}
          />
          {!input && (
            <button className="btn btn-sm btn-secondary" style={{ marginTop: 8 }} onClick={() => setInput(SAMPLE_PROMPT)}>
              📥 加载示例
            </button>
          )}
        </div>
        <div className="compare-pane">
          <h4>
            ✨ 优化后 ({optTokens.toLocaleString()} tokens)
            {savedTokens > 0 && (
              <span style={{ color: 'var(--success)', marginLeft: 8, fontSize: 13 }}>
                ↓ {savingsPercent}%
              </span>
            )}
          </h4>
          <pre>{optimized || '（等待输入...）'}</pre>
        </div>
      </div>

      {input.trim() && savedTokens > 0 && (
        <div className="card">
          <div className="card-title">📊 优化效果分析</div>
          <div className="stat-grid">
            <div className="stat-item">
              <div className="stat-value">{origTokens.toLocaleString()}</div>
              <div className="stat-label">优化前 Tokens</div>
            </div>
            <div className="stat-item success">
              <div className="stat-value">{optTokens.toLocaleString()}</div>
              <div className="stat-label">优化后 Tokens</div>
            </div>
            <div className="stat-item accent">
              <div className="stat-value">-{savedTokens.toLocaleString()}</div>
              <div className="stat-label">单次节省</div>
            </div>
            <div className="stat-item info">
              <div className="stat-value">{savingsPercent}%</div>
              <div className="stat-label">节省比例</div>
            </div>
          </div>

          <div className="result-row">
            <span className="result-tag">
              <span className="dot" style={{ background: 'var(--accent)' }} />
              日省 (50轮)
            </span>
            <strong>{dailySaving.toLocaleString()} Tokens</strong>
            <span style={{ color: 'var(--muted)', fontSize: 13, marginLeft: 4 }}>
              ≈ {(dailySaving * 0.001).toFixed(0)}K tokens
            </span>
          </div>
          <div className="result-row">
            <span className="result-tag">
              <span className="dot" style={{ background: 'var(--success)' }} />
              月省 (30天)
            </span>
            <strong>{(dailySaving * 30).toLocaleString()} Tokens</strong>
          </div>
          <div className="result-row">
            <span className="result-tag">
              <span className="dot" style={{ background: 'var(--info)' }} />
              年省 (365天)
            </span>
            <strong>{(dailySaving * 365).toLocaleString()} Tokens</strong>
            <span style={{ color: 'var(--muted)', fontSize: 13, marginLeft: 4 }}>
              持续的优化习惯带来显著 Token 节约
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
