import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';

// Simulated usage data
const generateDailyData = () => {
  const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  return days.map((day, i) => ({
    name: day,
    input: Math.floor(80000 + Math.random() * 120000),
    output: Math.floor(20000 + Math.random() * 60000),
    conversations: Math.floor(30 + Math.random() * 40),
  }));
};

const generateModelUsage = () => [
  { name: 'MiMo-V2.5', value: 45, color: '#ff6900' },
  { name: 'Claude Sonnet', value: 25, color: '#d97706' },
  { name: 'GPT-4o', value: 15, color: '#10a37f' },
  { name: 'DeepSeek-V3', value: 10, color: '#4f46e5' },
  { name: '其他', value: 5, color: '#94a3b8' },
];

const generateHourlyData = () => {
  const data = [];
  for (let h = 0; h < 24; h++) {
    data.push({
      name: `${h}:00`,
      tokens: h >= 9 && h <= 23 ? Math.floor(3000 + Math.random() * 15000) : Math.floor(100 + Math.random() * 2000),
    });
  }
  return data;
};

const dailyData = generateDailyData();
const modelUsage = generateModelUsage();
const hourlyData = generateHourlyData();

const totalWeekly = dailyData.reduce((s, d) => s + d.input + d.output, 0);
const avgDaily = Math.floor(totalWeekly / 7);
const peakDay = dailyData.reduce((max, d) => (d.input + d.output > max.input + max.output ? d : max), dailyData[0]);

export default function UsageDashboard() {
  const [period, setPeriod] = useState('week');

  return (
    <div>
      <div className="alert alert-info">
        📊 <strong>用量仪表盘</strong> — 模拟展示 AI 开发者的 Token 使用情况。实际使用 MiMo 模型后，
        可在 MiMo 开放平台查看更详细的用量分析。
      </div>

      <div className="card">
        <div className="card-title" style={{ justifyContent: 'space-between' }}>
          <span>📈 概览数据</span>
          <div className="toggle-group">
            {['week', 'month'].map(p => (
              <button key={p} className={`toggle-btn ${period === p ? 'active' : ''}`} onClick={() => setPeriod(p)}>
                {p === 'week' ? '本周' : '本月'}
              </button>
            ))}
          </div>
        </div>
        <div className="stat-grid">
          <div className="stat-item accent">
            <div className="stat-value">{(totalWeekly * (period === 'month' ? 4.3 : 1) / 1000000).toFixed(2)}M</div>
            <div className="stat-label">总 Token 消耗</div>
          </div>
          <div className="stat-item info">
            <div className="stat-value">{(avgDaily * (period === 'month' ? 4.3 : 1) / 1000).toFixed(0)}K</div>
            <div className="stat-label">日均 Token</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{Math.floor(dailyData.reduce((s, d) => s + d.conversations, 0) * (period === 'month' ? 4.3 : 1))}</div>
            <div className="stat-label">总对话轮数</div>
          </div>
          <div className="stat-item success">
            <div className="stat-value">{peakDay.name}</div>
            <div className="stat-label">高峰使用日</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">📊 每日 Token 消耗趋势</div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={dailyData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: '1px solid #ebebeb', fontSize: 13 }}
                formatter={(value) => `${value.toLocaleString()} tokens`}
              />
              <Bar dataKey="input" name="输入 Token" fill="#ff6900" radius={[4, 4, 0, 0]} />
              <Bar dataKey="output" name="输出 Token" fill="#fbbf24" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="card">
          <div className="card-title">🥧 模型使用占比</div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={modelUsage}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {modelUsage.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
                <Legend
                  formatter={(value) => <span style={{ fontSize: 12 }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-title">⏰ 24h Token 消耗分布</div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={3} />
                <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: '1px solid #ebebeb', fontSize: 12 }}
                  formatter={(value) => `${value.toLocaleString()} tokens`}
                />
                <Line
                  type="monotone"
                  dataKey="tokens"
                  stroke="#ff6900"
                  strokeWidth={2}
                  dot={false}
                  name="Token 消耗"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">💡 优化建议</div>
        <div style={{ display: 'grid', gap: 10 }}>
          {[
            { icon: '🎯', text: '高峰时段 (14:00-17:00) 占日用量 40%，考虑利用 MiMo 非高峰 8 折优惠错峰使用' },
            { icon: '📝', text: '输入/输出比 4:1，建议使用 Prompt 优化器压缩输入上下文' },
            { icon: '🔄', text: '相似对话类型占 35%，可建立 Prompt 模板减少重复 Token 消耗' },
            { icon: '📊', text: 'MiMo-V2.5 占比最高 (45%)，建议申请 Max Plan 获得更充足的免费额度' },
          ].map((tip, i) => (
            <div key={i} className="result-row">
              <span>{tip.icon}</span>
              <span style={{ fontSize: 13 }}>{tip.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
