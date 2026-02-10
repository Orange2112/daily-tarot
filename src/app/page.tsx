'use client';
import { useState, useEffect } from 'react';
import ModeSelector from '@/components/ModeSelector';
import TarotDeck from '@/components/TarotDeck';
import ReadingResult from '@/components/ReadingResult';
import ShareButton from '@/components/ShareButton';
import BackgroundMusic from '@/components/BackgroundMusic';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Moon, Stars } from 'lucide-react';

type UserMode = 'beginner' | 'advanced' | null;
type AppState = 'mode-select' | 'card-select' | 'question' | 'reading' | 'result';

export default function Home() {
  const [userMode, setUserMode] = useState<UserMode>(null);
  const [appState, setAppState] = useState<AppState>('mode-select');
  const [selectedCards, setSelectedCards] = useState<any[]>([]);
  const [userQuestion, setUserQuestion] = useState('');
  const [isDrawing, setIsDrawing] = useState(false);

  const handleModeSelect = (mode: UserMode) => {
    setUserMode(mode);
    setAppState('card-select');
  };

  const handleCardSelect = (cards: any[]) => {
    setSelectedCards(cards);
    setAppState('question');
  };

  const handleQuestionSubmit = (question: string) => {
    setUserQuestion(question);
    setIsDrawing(true);
    
    // 模拟占卜过程
    setTimeout(() => {
      setIsDrawing(false);
      setAppState('result');
    }, 2000);
  };

  const handleReset = () => {
    setUserMode(null);
    setAppState('mode-select');
    setSelectedCards([]);
    setUserQuestion('');
  };

  return (
    <div className="min-h-screen bg-mystic-gradient relative overflow-hidden">
      {/* 星空背景 */}
      <div className="absolute inset-0 bg-star-pattern opacity-20"></div>
      
      {/* 闪烁星星 */}
      <div className="absolute inset-0 overflow-hidden">
      </div>

      {/* 主内容 */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* 标题 */}
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <Moon className="w-8 h-8 text-mystical-gold" />
            <h1 className="text-5xl md:text-6xl font-cinzel font-bold bg-gradient-to-r from-mystical-gold via-mystical-silver to-mystical-gold bg-clip-text text-transparent">
              每日塔罗
            </h1>
            <Stars className="w-8 h-8 text-mystical-gold" />
          </div>
          <p className="text-mystical-silver font-cormorant text-lg">
            探索内心深处的智慧与指引
          </p>
        </motion.header>

        {/* 主区域 */}
        <main className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            {appState === 'mode-select' && (
              <motion.div
                key="mode-select"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <ModeSelector onSelect={handleModeSelect} />
              </motion.div>
            )}

            {appState === 'card-select' && userMode && (
              <motion.div
                key="card-select"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
              >
                <TarotDeck
                  mode={userMode}
                  onCardSelect={handleCardSelect}
                  onBack={() => setAppState('mode-select')}
                />
              </motion.div>
            )}

            {appState === 'question' && (
              <motion.div
                key="question"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md mx-auto"
              >
                <div className="bg-mystical-purple/50 backdrop-blur-lg rounded-2xl p-8 border border-mystical-gold/30">
                  <h2 className="text-2xl font-cinzel text-mystical-gold mb-6 text-center">
                    最近有什么疑惑需要解答
                  </h2>
                  <textarea
                    className="w-full h-40 bg-mystical-dark/80 border border-mystical-silver/30 rounded-lg p-4 text-white font-cormorant text-lg focus:outline-none focus:ring-2 focus:ring-mystical-gold"
                    placeholder="请输入你的问题或困惑..."
                    value={userQuestion}
                    onChange={(e) => setUserQuestion(e.target.value)}
                  />
                  <button
                    onClick={() => handleQuestionSubmit(userQuestion)}
                    disabled={!userQuestion.trim()}
                    className="mt-6 w-full py-3 bg-gradient-to-r from-mystical-gold to-mystical-purple text-mystical-dark font-cinzel font-bold text-lg rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    开始解读
                  </button>
                </div>
              </motion.div>
            )}

            {isDrawing && (
              <motion.div
                key="drawing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed inset-0 flex items-center justify-center bg-black/80 z-50"
              >
                <div className="text-center">
                  <div className="w-24 h-24 border-4 border-mystical-gold border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                  <p className="text-2xl font-cinzel text-mystical-gold animate-pulse">
                    正在连接宇宙能量...
                  </p>
                </div>
              </motion.div>
            )}

            {appState === 'result' && (
              <motion.div
                key="result"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <ReadingResult
                  cards={selectedCards}
                  question={userQuestion}
                  mode={userMode!}
                />
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                  <ShareButton result={{ cards: selectedCards, question: userQuestion }} />
                  <button
                    onClick={handleReset}
                    className="px-8 py-3 bg-mystical-dark border border-mystical-gold text-mystical-gold font-cinzel rounded-lg hover:bg-mystical-gold hover:text-mystical-dark transition-colors"
                  >
                    重新开始
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* 免责声明 */}
        <footer className="mt-16 pt-8 border-t border-mystical-gold/20">
          <p className="text-center text-mystical-silver/70 font-cormorant text-sm max-w-3xl mx-auto leading-relaxed">
            塔罗牌的一套用于自我对话、心理分析和洞察可能性的象征性语法。
            它的力量不在于预言，而在于通过丰富的象征，帮你厘清现状、看到盲点、理解内在情绪，
            从而为自己的选择赋予更多的觉知和力量。（网站仅供娱乐，请勿迷信）
          </p>
        </footer>
      </div>

      {/* 背景音乐 */}
      <BackgroundMusic />
    </div>
  );
}