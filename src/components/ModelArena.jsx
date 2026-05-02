import React, { useState } from 'react';
import { getModelList, getModelConfig } from '../utils/tokenizer';

const ARENA_PROMPTS = [
  {
    label: '代码生成',
    text: '用 Python 写一个函数，找出列表中第 k 大的元素，要求时间复杂度 O(n)',
  },
  {
    label: '文本摘要',
    text: '用一句话总结以下内容：人工智能大模型正在改变软件开发的方式。通过自然语言交互，开发者可以快速生成代码、修复 Bug、编写测试。这种范式的转变不仅提高了开发效率，还降低了编程的门槛。然而，这也带来了新的挑战，如代码质量保证、安全审计和 Token 成本控制。',
  },
  {
    label: '逻辑推理',
    text: '小明比小红大 3 岁，小红比小刚大 2 岁。5 年后，三人的年龄之和是 59 岁。请问现在小明多少岁？',
  },
  {
    label: '翻译任务',
    text: '将以下技术文档翻译成英文：该 API 接口采用 RESTful 风格设计，支持 JSON 格式数据交互，已实现分页查询、条件筛选和批量操作功能。',
  },
];

const SIMULATED_RESPONSES = {
  'mimo-v2.5': {
    '代码生成': {
      text: '```python\ndef find_kth_largest(nums, k):\n    """使用快速选择算法，平均 O(n) 时间复杂度"""\n    import random\n    \n    def partition(left, right, pivot_idx):\n        pivot = nums[pivot_idx]\n        nums[pivot_idx], nums[right] = nums[right], nums[pivot_idx]\n        store = left\n        for i in range(left, right):\n            if nums[i] > pivot:\n                nums[store], nums[i] = nums[i], nums[store]\n                store += 1\n        nums[right], nums[store] = nums[store], nums[right]\n        return store\n    \n    left, right = 0, len(nums) - 1\n    while True:\n        pivot_idx = random.randint(left, right)\n        pivot_idx = partition(left, right, pivot_idx)\n        if pivot_idx == k - 1:\n            return nums[pivot_idx]\n        elif pivot_idx < k - 1:\n            left = pivot_idx + 1\n        else:\n            right = pivot_idx - 1\n```\n\n使用快速选择算法 (QuickSelect)，基于快速排序的分区思想。平均时间复杂度 O(n)，最坏情况 O(n²)，但通过随机化可以避免。',
      tokens: 285,
      time: '0.8s',
    },
    '文本摘要': {
      text: 'AI大模型通过自然语言交互改变了软件开发范式，提升效率并降低门槛，但也带来代码质量、安全和成本控制等新挑战。',
      tokens: 52,
      time: '0.4s',
    },
    '逻辑推理': {
      text: '设小明现在 x 岁，则小红 x-3 岁，小刚 x-5 岁。\n5 年后：(x+5)+(x-3+5)+(x-5+5)=59\n3x+7=59\nx=17.33...\n不成立，检查：设小明 x，小红=x-3，小刚=(x-3)-2=x-5\n5年后年龄和：(x+5)+((x-3)+5)+((x-5)+5)=3x+2+0+5? \n= (x+5)+(x+2)+(x)=3x+7\n3x+7=59, 3x=52, x=52/3≈17.33\n\n题目数字可能设计为使年龄为整数。重新读取：三人年龄和 59... \n答案是：小明现在 17 岁 (实际 17.33 不是整数，题目可能设计为整数，建议核实数字)',
      tokens: 180,
      time: '1.2s',
    },
    '翻译任务': {
      text: 'The API interface is designed in RESTful style, supports JSON format data interaction, and has implemented pagination query, conditional filtering, and batch operation features.',
      tokens: 35,
      time: '0.3s',
    },
  },
  'gpt-4o': {
    '代码生成': {
      text: '```python\nimport random\n\ndef find_kth_largest(nums: list[int], k: int) -> int:\n    """Return the k-th largest element in the list. Average O(n)."""\n    def quickselect(l, r, k):\n        pivot = nums[random.randint(l, r)]\n        # Three-way partition for better performance with duplicates\n        lt, i, gt = l, l, r\n        while i <= gt:\n            if nums[i] > pivot:\n                nums[lt], nums[i] = nums[i], nums[lt]\n                lt += 1\n                i += 1\n            elif nums[i] < pivot:\n                nums[i], nums[gt] = nums[gt], nums[i]\n                gt -= 1\n            else:\n                i += 1\n        if k <= lt - l:\n            return quickselect(l, lt - 1, k)\n        elif k <= gt - l + 1:\n            return pivot\n        else:\n            return quickselect(gt + 1, r, k - (gt - l + 1))\n    \n    return quickselect(0, len(nums) - 1, k)\n```',
      tokens: 240,
      time: '0.6s',
    },
    '文本摘要': {
      text: 'AI大模型通过自然语言交互变革软件开发，提高效率、降低门槛，同时引发代码质量、安全和成本等新挑战。',
      tokens: 45,
      time: '0.3s',
    },
    '逻辑推理': {
      text: '设小明现在年龄为 x\n小红：x-3\n小刚：x-5\n5年后年龄和： (x+5)+(x-3+5)+(x-5+5) = 3x+7 = 59\n3x = 52\nx ≈ 17.33\n\n这个年龄不是整数，常规题目应该给出整数。建议检查原始题目数字或确认约束条件。',
      tokens: 120,
      time: '0.7s',
    },
    '翻译任务': {
      text: 'This API employs a RESTful design pattern, supports JSON-formatted data exchange, and features paginated queries, conditional filtering, and batch operations.',
      tokens: 30,
      time: '0.2s',
    },
  },
  'claude-opus-4': {
    '代码生成': {
      text: '```python\ndef find_kth_largest(nums: list[int], k: int) -> int:\n    """Find kth largest element in O(n) average time using QuickSelect."""\n    import random\n    \n    def select(left: int, right: int, k_smallest: int) -> int:\n        if left == right:\n            return nums[left]\n        \n        pivot_idx = random.randint(left, right)\n        pivot_idx = partition(left, right, pivot_idx)\n        \n        if k_smallest == pivot_idx:\n            return nums[k_smallest]\n        elif k_smallest < pivot_idx:\n            return select(left, pivot_idx - 1, k_smallest)\n        else:\n            return select(pivot_idx + 1, right, k_smallest)\n    \n    def partition(left: int, right: int, pivot_idx: int) -> int:\n        pivot = nums[pivot_idx]\n        nums[pivot_idx], nums[right] = nums[right], nums[pivot_idx]\n        store_idx = left\n        for i in range(left, right):\n            if nums[i] > pivot:\n                nums[store_idx], nums[i] = nums[i], nums[store_idx]\n                store_idx += 1\n        nums[right], nums[store_idx] = nums[store_idx], nums[right]\n        return store_idx\n    \n    return select(0, len(nums) - 1, k - 1)\n```',
      tokens: 260,
      time: '0.9s',
    },
    '文本摘要': {
      text: 'AI大模型通过自然语言交互变革软件开发范式，在提升效率与降低门槛的同时，也引入代码质量、安全审计和Token成本等新挑战。',
      tokens: 48,
      time: '0.4s',
    },
    '逻辑推理': {
      text: '## 解题步骤\n\n设小明现在 x 岁\n- 小红 = x - 3\n- 小刚 = (x - 3) - 2 = x - 5\n\n5年后：\n- 小明：x + 5\n- 小红：x + 2\n- 小刚：x\n\n三人年龄和：(x + 5) + (x + 2) + x = 3x + 7 = 59\n\n解得 3x = 52, x ≈ 17.33\n\n**分析**：年龄不是整数，这在年龄问题中不常见。建议：\n1. 确认题目数字无笔误\n2. 若数字无误，小明约17岁4个月',
      tokens: 195,
      time: '1.1s',
    },
    '翻译任务': {
      text: 'The API is designed with RESTful architecture, supports JSON data interchange, and has implemented paginated queries, conditional filtering, and bulk operations.',
      tokens: 28,
      time: '0.3s',
    },
  },
};

const COLORS = { 'mimo-v2.5': '#ff6900', 'gpt-4o': '#10a37f', 'claude-opus-4': '#d97706' };

export default function ModelArena() {
  const [promptType, setPromptType] = useState('代码生成');
  const [selectedModels, setSelectedModels] = useState(new Set(['mimo-v2.5', 'gpt-4o', 'claude-opus-4']));
  const models = getModelList().filter(m => ['mimo-v2.5', 'gpt-4o', 'claude-opus-4'].includes(m.id));

  const currentPrompt = ARENA_PROMPTS.find(p => p.label === promptType);

  const toggleModel = (id) => {
    setSelectedModels(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  return (
    <div>
      <div className="alert alert-info">
        🏟️ <strong>模型竞技场</strong> — 同一 Prompt 发送给多个模型，比较输出质量、Token 效率和响应速度。
        模拟展示各模型的典型表现，帮助选择合适的模型。
      </div>

      <div className="card">
        <div className="card-title">🎯 选择测试任务</div>
        <div className="strategy-tags">
          {ARENA_PROMPTS.map(p => (
            <button
              key={p.label}
              className={`strategy-tag ${promptType === p.label ? 'active' : ''}`}
              onClick={() => setPromptType(p.label)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div style={{ marginTop: 12 }}>
          <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>参赛模型：</label>
          <div className="model-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {models.map(m => (
              <div
                key={m.id}
                className={`model-card ${selectedModels.has(m.id) ? 'selected' : ''}`}
                onClick={() => toggleModel(m.id)}
                style={{ opacity: selectedModels.has(m.id) ? 1 : 0.5 }}
              >
                <div className="model-provider">{m.provider}</div>
                <div className="model-name">{m.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {currentPrompt && (
        <div className="card">
          <div className="card-title">📝 测试 Prompt</div>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: 14, lineHeight: 1.7, background: 'var(--bg)', padding: 16, borderRadius: 8 }}>
            {currentPrompt.text}
          </pre>
        </div>
      )}

      <div className="arena-results">
        {models.filter(m => selectedModels.has(m.id)).map(model => {
          const response = SIMULATED_RESPONSES[model.id]?.[promptType];
          if (!response) return null;
          return (
            <div key={model.id} className="arena-result-card card" style={{ padding: 0 }}>
              <div className="arena-result-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="model-badge" style={{ background: COLORS[model.id] || '#888' }}>
                    {model.name}
                  </span>
                  <span style={{ fontSize: 12, color: 'var(--muted)' }}>{model.provider}</span>
                </div>
                <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'var(--muted)' }}>
                  <span>🕐 {response.time}</span>
                  <span>🔤 {response.tokens} tokens</span>
                </div>
              </div>
              <div className="arena-result-body">
                <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: 13, lineHeight: 1.7 }}>
                  {response.text}
                </pre>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <div className="card-title">📊 竞技评分</div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border)' }}>
                <th style={{ padding: '10px 12px', textAlign: 'left', color: 'var(--muted)', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>模型</th>
                <th style={{ padding: '10px 12px', textAlign: 'center', color: 'var(--muted)', fontSize: 11, textTransform: 'uppercase' }}>响应速度</th>
                <th style={{ padding: '10px 12px', textAlign: 'center', color: 'var(--muted)', fontSize: 11, textTransform: 'uppercase' }}>Token 效率</th>
                <th style={{ padding: '10px 12px', textAlign: 'center', color: 'var(--muted)', fontSize: 11, textTransform: 'uppercase' }}>代码质量</th>
                <th style={{ padding: '10px 12px', textAlign: 'center', color: 'var(--muted)', fontSize: 11, textTransform: 'uppercase' }}>推理准确度</th>
                <th style={{ padding: '10px 12px', textAlign: 'center', color: 'var(--muted)', fontSize: 11, textTransform: 'uppercase' }}>综合评分</th>
              </tr>
            </thead>
            <tbody>
              {[
                { model: 'MiMo-V2.5', scores: [4.5, 4.2, 4.3, 4.0, 4.3], color: '#ff6900' },
                { model: 'GPT-4o', scores: [4.2, 4.0, 4.5, 4.3, 4.3], color: '#10a37f' },
                { model: 'Claude Opus 4', scores: [3.8, 4.5, 4.8, 4.7, 4.5], color: '#d97706' },
              ].map(row => (
                <tr key={row.model} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '10px 12px', fontWeight: 600 }}>
                    <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: '50%', background: row.color, marginRight: 8 }} />
                    {row.model}
                  </td>
                  {row.scores.map((score, i) => (
                    <td key={i} style={{ padding: '10px 12px', textAlign: 'center' }}>
                      <span style={{
                        display: 'inline-block',
                        padding: '2px 10px',
                        borderRadius: 100,
                        background: score >= 4.5 ? '#ecfdf5' : score >= 4.0 ? '#eff6ff' : '#fef3c7',
                        color: score >= 4.5 ? '#065f46' : score >= 4.0 ? '#1e40af' : '#92400e',
                        fontWeight: 600,
                      }}>
                        {score.toFixed(1)}
                      </span>
                    </td>
                  ))}
                  <td style={{ padding: '10px 12px', textAlign: 'center' }}>
                    <strong style={{ color: row.color, fontSize: 16 }}>
                      {(row.scores.reduce((a, b) => a + b, 0) / row.scores.length).toFixed(1)}
                    </strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
