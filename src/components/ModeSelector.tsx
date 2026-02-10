'use client';
import { motion } from 'framer-motion';
import { Sparkles, BookOpen, Star } from 'lucide-react';

interface ModeSelectorProps {
  onSelect: (mode: 'beginner' | 'advanced') => void;
}

export default function ModeSelector({ onSelect }: ModeSelectorProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-cinzel text-mystical-gold mb-4">
  选择你的占卜模式
</h2>
        <p className="text-mystical-silver font-cormorant text-lg">
          根据你的经验选择适合的占卜方式
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* 新手模式 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-mystical-purple/40 backdrop-blur-lg rounded-2xl p-8 border-2 border-mystical-gold/30 cursor-pointer group"
          onClick={() => onSelect('beginner')}
        >
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
              <BookOpen className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-cinzel text-white mb-4">新手入门</h3>
            <p className="text-mystical-silver font-cormorant mb-6">
              简洁易懂的解读，专注于基础含义和正向指引，适合初次接触塔罗牌的您
            </p>
            <ul className="text-left text-mystical-silver space-y-2 mb-6">
              <li className="flex items-center">
                <Sparkles className="w-4 h-4 text-mystical-gold mr-2" />
                简化的牌意解读
              </li>
              <li className="flex items-center">
                <Sparkles className="w-4 h-4 text-mystical-gold mr-2" />
                正向能量指引
              </li>
              <li className="flex items-center">
                <Sparkles className="w-4 h-4 text-mystical-gold mr-2" />
                生活化建议
              </li>
            </ul>
            <button className="px-8 py-3 bg-mystical-gold text-mystical-dark font-cinzel font-bold rounded-lg hover:opacity-90 transition-opacity">
              开始新手占卜
            </button>
          </div>
        </motion.div>

        {/* 老手模式 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-mystical-dark/60 backdrop-blur-lg rounded-2xl p-8 border-2 border-mystical-silver/30 cursor-pointer group"
          onClick={() => onSelect('advanced')}
        >
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-red-600 rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
              <Star className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-cinzel text-white mb-4">专业解读</h3>
            <p className="text-mystical-silver font-cormorant mb-6">
              包含逆位牌、深层象征和复杂牌阵解读，适合有经验的塔罗爱好者
            </p>
            <ul className="text-left text-mystical-silver space-y-2 mb-6">
              <li className="flex items-center">
                <Sparkles className="w-4 h-4 text-mystical-silver mr-2" />
                包含逆位解读
              </li>
              <li className="flex items-center">
                <Sparkles className="w-4 h-4 text-mystical-silver mr-2" />
                深层象征分析
              </li>
              <li className="flex items-center">
                <Sparkles className="w-4 h-4 text-mystical-silver mr-2" />
                专业术语解读
              </li>
              <li className="flex items-center">
                <Sparkles className="w-4 h-4 text-mystical-silver mr-2" />
                多维度分析
              </li>
            </ul>
            <button className="px-8 py-3 bg-gradient-to-r from-mystical-silver to-mystical-purple text-white font-cinzel font-bold rounded-lg hover:opacity-90 transition-opacity">
              开始专业占卜
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}