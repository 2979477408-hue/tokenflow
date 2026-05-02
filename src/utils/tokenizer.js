// Token estimation for major AI models (approximate, based on cl100k_base / o200k_base)
// Reference: 1 token ≈ 0.75 English words ≈ 0.5 Chinese characters

const MODEL_CONFIGS = {
  'mimo-v2.5': { name: 'MiMo-V2.5', provider: 'Xiaomi', color: '#ff6900', tokensPerChinese: 0.55, tokensPerEnglish: 0.25, tokensPerCode: 0.3 },
  'mimo-v2.5-pro': { name: 'MiMo-V2.5-Pro', provider: 'Xiaomi', color: '#ff6900', tokensPerChinese: 0.55, tokensPerEnglish: 0.25, tokensPerCode: 0.3 },
  'gpt-4o': { name: 'GPT-4o', provider: 'OpenAI', color: '#10a37f', tokensPerChinese: 0.6, tokensPerEnglish: 0.25, tokensPerCode: 0.3 },
  'gpt-4-turbo': { name: 'GPT-4 Turbo', provider: 'OpenAI', color: '#10a37f', tokensPerChinese: 0.6, tokensPerEnglish: 0.25, tokensPerCode: 0.3 },
  'claude-opus-4': { name: 'Claude Opus 4', provider: 'Anthropic', color: '#d97706', tokensPerChinese: 0.5, tokensPerEnglish: 0.2, tokensPerCode: 0.25 },
  'claude-sonnet-4': { name: 'Claude Sonnet 4', provider: 'Anthropic', color: '#d97706', tokensPerChinese: 0.5, tokensPerEnglish: 0.2, tokensPerCode: 0.25 },
  'deepseek-v3': { name: 'DeepSeek-V3', provider: 'DeepSeek', color: '#4f46e5', tokensPerChinese: 0.5, tokensPerEnglish: 0.25, tokensPerCode: 0.3 },
  'gemini-2.5-pro': { name: 'Gemini 2.5 Pro', provider: 'Google', color: '#4285f4', tokensPerChinese: 0.55, tokensPerEnglish: 0.25, tokensPerCode: 0.3 },
  'qwen3': { name: 'Qwen3', provider: 'Alibaba', color: '#00a8ff', tokensPerChinese: 0.5, tokensPerEnglish: 0.25, tokensPerCode: 0.3 },
};

// Pricing in CNY per 1M tokens (approximate, for estimation)
const MODEL_PRICING = {
  'mimo-v2.5': { input: 0, output: 0, note: 'MiMo Orbit 免费额度' },
  'mimo-v2.5-pro': { input: 0, output: 0, note: 'MiMo Orbit 免费额度' },
  'gpt-4o': { input: 18, output: 54 },
  'gpt-4-turbo': { input: 72, output: 216 },
  'claude-opus-4': { input: 108, output: 540 },
  'claude-sonnet-4': { input: 22, output: 108 },
  'deepseek-v3': { input: 2, output: 8 },
  'gemini-2.5-pro': { input: 9, output: 36 },
  'qwen3': { input: 4, output: 12 },
};

export function getModelConfig(modelId) {
  return MODEL_CONFIGS[modelId] || MODEL_CONFIGS['gpt-4o'];
}

export function getModelPricing(modelId) {
  return MODEL_PRICING[modelId] || MODEL_PRICING['gpt-4o'];
}

export function getModelList() {
  return Object.entries(MODEL_CONFIGS).map(([id, cfg]) => ({ id, ...cfg }));
}

export function estimateTokens(text, modelId = 'gpt-4o') {
  const cfg = getModelConfig(modelId);
  const chineseChars = (text.match(/[一-鿿㐀-䶿]/g) || []).length;
  const englishWords = (text.match(/[a-zA-Z]+/g) || []).reduce((sum, w) => sum + w.length / 4, 0);
  const codeChars = (text.match(/[{}()\[\];=<>+\-*/%&|^!~`@#$:'",.\\\/?_]/g) || []).length;
  const digits = (text.match(/\d+/g) || []).reduce((sum, d) => sum + d.length / 3, 0);
  const other = text.length - chineseChars - (englishWords * 4) - codeChars - (digits * 3);

  return Math.ceil(
    chineseChars * cfg.tokensPerChinese +
    englishWords * cfg.tokensPerEnglish +
    codeChars * cfg.tokensPerCode +
    digits * 0.3 +
    Math.max(0, other) * 0.2
  );
}

export function estimateCost(inputTokens, outputTokens, modelId) {
  const pricing = getModelPricing(modelId);
  return ((inputTokens * pricing.input + outputTokens * pricing.output) / 1000000).toFixed(4);
}

export function tokenToCredits(tokens, planCredits = 1600000000) {
  // MiMo Max Plan: 16亿 credits
  return {
    creditsNeeded: Math.ceil(tokens * 1.2), // with overhead
    percentOfPlan: ((tokens * 1.2 / planCredits) * 100).toFixed(4),
  };
}
