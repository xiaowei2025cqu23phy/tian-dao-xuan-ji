import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings } from 'lucide-react';
import { Lunar } from 'lunar-javascript';
import BaziSection from './components/BaziSection';
import IChingSection from './components/IChingSection';
import HeHunSection from './components/HeHunSection';
import ZeririSection from './components/ZeririSection';
import AlmanacPanel from './components/AlmanacPanel';

import AISettingsModal from './components/AISettingsModal';
import { AIConfig, DEFAULT_AI_CONFIG } from './services/aiService';

// 农历十二月雅称（花月）
const POETIC_MONTHS: Record<number, string> = {
  1: '柳月', 2: '杏月', 3: '桃月', 4: '槐月', 5: '榴月', 6: '荷月',
  7: '巧月', 8: '桂月', 9: '菊月', 10: '阳月', 11: '葭月', 12: '梅月',
};

const TABS = [
  { id: 'bazi', label: '生辰八字' },
  { id: 'iching', label: '周易起卦' },
  { id: 'hehun', label: '合婚问姻' },
  { id: 'zeri', label: '择吉日' },
] as const;

export default function App() {
  const [activeTab, setActiveTab] = useState<typeof TABS[number]['id']>('bazi');
  // 依当前时刻动态推算岁次与农历月（避免硬编码过时）
  const [era] = useState(() => {
    const l = Lunar.fromDate(new Date());
    return {
      year: l.getYearInGanZhi(),
      month: l.getMonthInChinese(),
      poetic: POETIC_MONTHS[Math.abs(l.getMonth())] || '',
    };
  });
  const [aiConfig, setAiConfig] = useState<AIConfig>(() => {
    const saved = localStorage.getItem('ai_config');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_AI_CONFIG;
      }
    }
    return DEFAULT_AI_CONFIG;
  });
  const [showSettings, setShowSettings] = useState(false);

  const saveConfig = (newConfig: AIConfig) => {
    setAiConfig(newConfig);
    localStorage.setItem('ai_config', JSON.stringify(newConfig));
  };

  return (
    <div className="app-shell min-h-screen min-w-0 text-ink-black font-serif-sc selection:bg-amber-gold/30 relative flex flex-col items-center overflow-x-hidden taoji-pattern">
      {/* Ink Wash Background Elements */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-ink-black/5 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-imperial-red/[0.04] rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Plum Blossom Poetry Accent（小屏隐藏，避免遮挡内容） */}
      <div className="hidden min-[1600px]:block fixed right-12 top-1/4 vertical-text font-serif-sc text-sm opacity-20 tracking-[1em] pointer-events-none select-none italic text-imperial-red font-bold">
        墙角数枝梅<br/>凌寒独自开<br/>遥知不是雪<br/>为有暗香来
      </div>

      {/* Brush Accents in Background */}
      <div className="fixed top-20 left-4 sm:left-20 brush-accent text-[40vw] md:text-[25vw] opacity-[0.05] text-ink-black">乾</div>
      <div className="fixed bottom-20 right-4 sm:right-20 brush-accent text-[40vw] md:text-[25vw] opacity-[0.05] text-imperial-red">坤</div>

      {/* Bagua Animated Ring Background */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vw] sm:w-[900px] sm:h-[900px] bagua-ring opacity-[0.06] pointer-events-none z-0" />

      <AISettingsModal 
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        config={aiConfig}
        onSave={saveConfig}
      />

      <header className="relative w-full max-w-[76rem] flex items-center justify-between gap-2 mb-5 sm:mb-7 lg:mb-9">
        <div className="min-w-0">
          <motion.h1
            initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
            className="font-brush text-[clamp(1.875rem,9vw,4.5rem)] leading-tight tracking-[0.1em] sm:tracking-[0.16em] ink-glow"
          >
            天道玄机
          </motion.h1>
          <div className="mt-1 flex items-center gap-2 sm:gap-4 text-[11px] sm:text-sm tracking-widest sm:tracking-[0.35em] font-bold text-imperial-red">
            <span>梅香透骨</span>
            <span className="w-5 sm:w-14 h-px bg-imperial-red/40" />
            <span>格物致知</span>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-6">
          <div className="text-right sm:pr-6 sm:border-r border-ink-black/15">
            <div className="text-sm min-[360px]:text-base sm:text-2xl lg:text-3xl font-calligraphy">岁次 {era.year}年</div>
            <div className="mt-1 text-[11px] sm:text-sm tracking-widest sm:tracking-[0.25em] text-imperial-red">{era.month}月{era.poetic ? ` · ${era.poetic}` : ''}</div>
          </div>
          <button
            onClick={() => setShowSettings(true)}
            className="min-h-11 min-w-11 p-2 sm:px-4 border border-ink-black/15 bg-white/75 rounded-full hover:bg-white text-ink-black/80 shadow-sm flex items-center justify-center gap-2 group"
            title="AI服务配置"
            aria-label="打开 AI 服务配置"
          >
            <Settings className="size-5 group-hover:rotate-90 transition-transform" />
            <span className="text-xs hidden sm:block font-bold uppercase tracking-widest">{aiConfig.provider}</span>
          </button>
        </div>
      </header>

      <main className="w-full min-w-0 max-w-[76rem] flex-1 z-10 mb-8 sm:mb-12">
        <nav aria-label="功能选择" className="grid grid-cols-4 gap-1 p-1 sm:p-1.5 mb-5 sm:mb-8 bg-white/75 border border-dark-gold/20 rounded-sm shadow-sm">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              aria-pressed={activeTab === id}
              className="min-h-11 sm:min-h-13 text-[13px] min-[375px]:text-sm sm:text-base font-bold tracking-wide sm:tracking-[0.25em] text-ink-black/75 hover:bg-paper aria-pressed:bg-ink-black aria-pressed:text-white transition-colors rounded-xs"
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="relative">
          <AnimatePresence mode="wait">
            {activeTab === 'bazi' ? (
              <motion.div
                key="bazi"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <BaziSection aiConfig={aiConfig} />
              </motion.div>
            ) : activeTab === 'iching' ? (
              <motion.div
                key="iching"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <IChingSection aiConfig={aiConfig} />
              </motion.div>
            ) : activeTab === 'hehun' ? (
              <motion.div
                key="hehun"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <HeHunSection aiConfig={aiConfig} />
              </motion.div>
            ) : (
              <motion.div
                key="zeri"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <ZeririSection />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <AlmanacPanel aiConfig={aiConfig} />

      <footer className="w-full min-w-0 max-w-[76rem] px-3 sm:px-6 py-6 sm:py-8 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 z-10 border-t border-dark-gold/10 mt-6 sm:mt-10 bg-white/20 backdrop-blur-sm">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[10px] tracking-[0.3em] font-bold uppercase opacity-50">
          <span>梅花易数 MEIHUA</span>
          <span className="hidden md:inline">·</span>
          <span>河图洛书 COSMOLOGY</span>
          <span className="hidden md:inline">·</span>
          <span>纳甲排盘 NAJIA</span>
        </div>
        <div className="text-center text-[10px] tracking-[0.2em] opacity-40 font-bold uppercase">
          © {new Date().getFullYear()} · 天道玄机 · 顺天应人 · HEAVENLY DECRYPT
        </div>
      </footer>
    </div>
  );
}
