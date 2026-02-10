'use client';

interface ReadingResultProps {
  cards: any[];
  question: string;
  mode: 'beginner' | 'advanced';
}

export default function ReadingResult({ cards, question, mode }: ReadingResultProps) {
  return (
    <div className="text-center p-8">
      <h3 className="text-2xl font-cinzel text-mystical-gold mb-4">占卜结果解读</h3>
      <p className="text-mystical-silver">模式：{mode} | 问题：{question || '（未提问）'}</p>
      <p className="mt-4">（此处将显示详细的牌意解读）</p>
    </div>
  );
}