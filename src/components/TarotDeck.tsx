'use client';

interface TarotDeckProps {
  mode: 'beginner' | 'advanced';
  onCardSelect: (cards: any[]) => void;
  onBack: () => void;
}

export default function TarotDeck({ mode, onCardSelect, onBack }: TarotDeckProps) {
  const handleMockDraw = () => {
    // 模拟抽牌，传入一个空数组代表抽到的牌
    onCardSelect([]);
  };

  return (
    <div className="text-center p-8">
      <h3 className="text-2xl font-cinzel text-mystical-gold mb-4">塔罗牌阵（{mode === 'beginner' ? '新手' : '专业'}模式）</h3>
      <p className="text-mystical-silver mb-6">点击下方按钮模拟抽牌</p>
      <div className="space-x-4">
        <button
          onClick={handleMockDraw}
          className="px-6 py-3 bg-mystical-gold text-mystical-dark font-cinzel rounded-lg hover:opacity-90"
        >
          抽取三张牌
        </button>
        <button
          onClick={onBack}
          className="px-6 py-3 bg-gray-700 text-white font-cinzel rounded-lg hover:opacity-90"
        >
          返回
        </button>
      </div>
    </div>
  );
}