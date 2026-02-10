'use client';

interface ShareButtonProps {
  result: { cards: any[]; question: string };
}

export default function ShareButton({ result }: ShareButtonProps) {
  return (
    <button className="px-6 py-3 bg-gradient-to-r from-mystical-gold to-mystical-purple text-white font-cinzel rounded-lg">
      分享结果
    </button>
  );
}