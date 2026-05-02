const STRATEGIES = [
  {
    id: 'remove-redundancy',
    name: '去除冗余表达',
    icon: '✂️',
    description: '移除重复描述、客套话和填充词',
    apply: (text) => text
      .replace(/请帮我|麻烦你|如果可以的话|能不能|方便的话/gi, '')
      .replace(/非常感谢|谢谢|感谢/gi, '')
      .replace(/实际上|基本上|说实话|老实说/gi, '')
      .replace(/\b(very|really|quite|extremely|highly|absolutely|definitely|certainly)\s+/gi, '')
      .replace(/([。！？；\n])\s*\1+/g, '$1')
      .replace(/\n{3,}/g, '\n\n')
      .trim(),
  },
  {
    id: 'merge-sentences',
    name: '句子合并精简',
    icon: '🔗',
    description: '将多个短句合并为简洁表达',
    apply: (text) => text
      .replace(/([^。！？\n]{2,})[。！？]\s*([^。！？\n]{2,})[。！？]/g, (_, s1, s2) => {
        if (s1.length + s2.length < 80 && !s1.includes('：') && !s2.includes('：')) {
          return s1 + '，' + s2 + '。';
        }
        return _;
      })
      .trim(),
  },
  {
    id: 'use-abbrev',
    name: '使用缩写与符号',
    icon: '📝',
    description: '用简短符号替代冗长表述',
    apply: (text) => text
      .replace(/举例来说|举个例子/gi, '如')
      .replace(/因此|所以|因而/gi, '故')
      .replace(/但是|然而|可是/gi, '但')
      .replace(/如果|假如|倘若/gi, '若')
      .replace(/并且|而且|此外/gi, '且')
      .replace(/或者|要么/gi, '或')
      .replace(/需要|必须|应当/gi, '需')
      .replace(/不能|无法|不可以/gi, '勿')
      .trim(),
  },
  {
    id: 'bullet-format',
    name: '结构化列表格式',
    icon: '📋',
    description: '将段落描述转为结构化列表',
    apply: (text) => {
      const lines = text.split('\n');
      return lines.map(line => {
        const m = line.match(/^[（(]?\d+[）).、]|^第[一二三四五六七八九十\d]+[步点项条]/);
        return m ? '- ' + line.replace(m[0], '').trim() : line;
      }).join('\n');
    },
  },
  {
    id: 'remove-formatting',
    name: '去除格式冗余',
    icon: '🧹',
    description: '移除不必要的格式标记',
    apply: (text) => text
      .replace(/[*_~`]{1,3}/g, '')
      .replace(/>\s/g, '')
      .replace(/\|\s/g, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim(),
  },
];

export function getStrategies() {
  return STRATEGIES;
}

export function applyStrategy(text, strategyId) {
  const strategy = STRATEGIES.find(s => s.id === strategyId);
  return strategy ? strategy.apply(text) : text;
}

export function applyAllStrategies(text) {
  return STRATEGIES.reduce((result, strategy) => strategy.apply(result), text);
}
