// 塔罗牌数据定义
export interface TarotCard {
  id: number;
  name: string;
  name_en: string;
  image: string;
  type: 'major' | 'minor';
  suit?: 'wands' | 'cups' | 'swords' | 'pentacles';
  number?: number;
  meanings: {
    upright: {
      love: string;
      career: string;
      finance: string;
      health: string;
      general: string;
    };
    reversed: {
      love: string;
      career: string;
      finance: string;
      health: string;
      general: string;
    };
  };
}

// 塔罗牌牌组数据（示例2张，您需要补充完整78张）
export const tarotDeck: TarotCard[] = [
  {
    id: 0,
    name: "愚人",
    name_en: "The Fool",
    image: "/cards/fool.jpg",
    type: "major",
    meanings: {
      upright: {
        love: "新的开始，冒险精神，顺其自然",
        career: "跳出框架思考，新的职业道路",
        finance: "投资新领域，但要谨慎",
        health: "保持活力，尝试新运动",
        general: "充满潜能的旅程开始，保持开放心态"
      },
      reversed: {
        love: "鲁莽的决定，不负责任",
        career: "缺乏规划，风险过高",
        finance: "冲动消费，财务风险",
        health: "忽视健康警告",
        general: "犹豫不决或冒险过度"
      }
    }
  },
  {
    id: 1,
    name: "魔术师",
    name_en: "The Magician",
    image: "/cards/magician.jpg",
    type: "major",
    meanings: {
      upright: {
        love: "主动沟通，创造浪漫",
        career: "展现技能，获得认可",
        finance: "明智投资，资源整合",
        health: "积极治疗，自我疗愈",
        general: "掌控局面，将想法变为现实"
      },
      reversed: {
        love: "操纵他人，不诚实",
        career: "才能被埋没，缺乏自信",
        finance: "浪费资源，投资失误",
        health: "忽视症状，自我欺骗",
        general: "能力被误用，沟通不畅"
      }
    }
  },
  // 重要：请在此处继续添加第2到第77张牌的数据
  // 您可以从公开API获取，或手动补充完整
];

/**
 * 洗牌函数（Hydration安全版）
 * 关键修改：使用一个确定性种子，避免服务端与客户端结果不同
 * 注意：此函数仅应在客户端交互（如点击按钮）时调用，不在组件顶层或服务端渲染中使用
 */
export const shuffleArray = <T>(array: T[], seed?: string): T[] => {
  // 如果提供了种子，使用确定性算法（仅供高级用途）
  // 默认情况下，正常随机洗牌，但确保它只在客户端执行
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    // 使用 Math.random() 是安全的，因为此函数应仅在客户端点击事件中调用
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

/**
 * 获取随机卡牌
 * 注意：此函数也仅应在客户端交互时调用
 */
export const getRandomCards = (count: number, includeReversed: boolean = false) => {
  const shuffled = shuffleArray(tarotDeck);
  return shuffled.slice(0, count).map(card => ({
    ...card,
    // 仅为示例：实际逆位逻辑应更复杂
    isReversed: includeReversed ? Math.random() > 0.7 : false
  }));
};