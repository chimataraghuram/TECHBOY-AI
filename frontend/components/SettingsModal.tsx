import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Settings,
  Cpu,
  User,
  Sparkles,
  Trash2,
  ExternalLink,
  Check,
  Monitor,
} from 'lucide-react';
import { PORTFOLIO_URL } from '../constants';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClearAllChats?: () => void;
}

type TabId = 'general' | 'model' | 'about';

const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onClearAllChats,
}) => {
  const [activeTab, setActiveTab] = useState<TabId>('general');
  const [enterToSend, setEnterToSend] = useState<boolean>(true);
  const [glassIntensity, setGlassIntensity] = useState<'balanced' | 'ultra'>('balanced');
  const [responseStyle, setResponseStyle] = useState<'balanced' | 'concise' | 'detailed'>('balanced');
  const [cleared, setCleared] = useState(false);

  const handleClear = () => {
    if (onClearAllChats) {
      onClearAllChats();
      setCleared(true);
      setTimeout(() => setCleared(false), 2000);
    }
  };

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'general', label: 'General', icon: <Settings size={16} /> },
    { id: 'model', label: 'AI & Model', icon: <Cpu size={16} /> },
    { id: 'about', label: 'About & Developer', icon: <User size={16} /> },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative w-full max-w-2xl rounded-3xl overflow-hidden bg-[#180C16]/85 backdrop-blur-xl border border-amber-glow/25 shadow-[0_25px_70px_rgba(0,0,0,0.8),0_0_40px_rgba(255,154,60,0.12)] text-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-gradient-to-r from-amber-glow/10 via-transparent to-rose-glow/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-amber-glow/25 to-rose-glow/25 border border-amber-glow/30 flex items-center justify-center text-amber-light">
                  <Settings size={18} />
                </div>
                <div>
                  <h2 className="text-base font-bold tracking-tight">Settings</h2>
                  <p className="text-[11px] text-white/50">TECHBOY AI Desktop Preferences</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                aria-label="Close settings"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body: ChatGPT/Gemini style left nav + right content */}
            <div className="flex flex-col sm:flex-row min-h-[340px]">
              {/* Left Navigation */}
              <div className="sm:w-52 p-3 border-b sm:border-b-0 sm:border-r border-white/10 flex sm:flex-col gap-1.5 bg-black/20">
                {tabs.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all text-left ${
                        active
                          ? 'bg-gradient-to-r from-amber-glow/25 to-rose-glow/20 text-amber-light border border-amber-glow/30 shadow-[0_0_15px_rgba(255,154,60,0.15)]'
                          : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Right Content */}
              <div className="flex-1 p-6 space-y-5 overflow-y-auto max-h-[60vh]">
                {activeTab === 'general' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div>
                        <p className="text-sm font-semibold">Liquid Glass & Orange Theme</p>
                        <p className="text-xs text-white/50">Translucent blur intensity</p>
                      </div>
                      <div className="flex gap-1.5 bg-black/30 p-1 rounded-xl border border-white/10">
                        {(['balanced', 'ultra'] as const).map((mode) => (
                          <button
                            key={mode}
                            onClick={() => setGlassIntensity(mode)}
                            className={`px-3 py-1 rounded-lg text-xs font-medium capitalize transition-all ${
                              glassIntensity === mode
                                ? 'bg-amber-glow/30 text-amber-light border border-amber-glow/40'
                                : 'text-white/50 hover:text-white'
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div>
                        <p className="text-sm font-semibold">Enter to Send</p>
                        <p className="text-xs text-white/50">Press Enter to send, Shift+Enter for new line</p>
                      </div>
                      <button
                        onClick={() => setEnterToSend(!enterToSend)}
                        className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                          enterToSend ? 'bg-amber-glow' : 'bg-white/20'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                            enterToSend ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>

                    {onClearAllChats && (
                      <div className="flex items-center justify-between p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20">
                        <div>
                          <p className="text-sm font-semibold text-rose-200">Clear Chat History</p>
                          <p className="text-xs text-rose-200/60">Remove all local conversation sessions</p>
                        </div>
                        <button
                          onClick={handleClear}
                          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-xs font-semibold text-rose-200 transition-all"
                        >
                          {cleared ? <Check size={14} /> : <Trash2 size={14} />}
                          <span>{cleared ? 'Cleared' : 'Clear All'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'model' && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-glow/10 to-rose-glow/10 border border-amber-glow/25">
                      <div className="flex items-center gap-2 text-amber-light mb-1">
                        <Sparkles size={16} />
                        <span className="text-sm font-bold">Gemini Neural Engine</span>
                      </div>
                      <p className="text-xs text-white/70">
                        Powered by Google Gemini API with real-time SSE streaming and agentic tool orchestration.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
                      <p className="text-sm font-semibold">Response Style</p>
                      <div className="grid grid-cols-3 gap-2">
                        {(['concise', 'balanced', 'detailed'] as const).map((style) => (
                          <button
                            key={style}
                            onClick={() => setResponseStyle(style)}
                            className={`py-2 px-3 rounded-xl text-xs font-semibold capitalize border transition-all ${
                              responseStyle === style
                                ? 'bg-amber-glow/25 border-amber-glow/40 text-amber-light'
                                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                            }`}
                          >
                            {style}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'about' && (
                  <div className="space-y-4">
                    {/* App Version */}
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-amber-glow/15 border border-amber-glow/30 flex items-center justify-center text-amber-light">
                          <Monitor size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-bold">TECHBOY AI</p>
                          <p className="text-xs text-white/50">Native Windows Desktop Application</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-glow/20 text-amber-light border border-amber-glow/30">
                        v1.0.0
                      </span>
                    </div>

                    {/* Developer Details */}
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-glow/10 via-white/5 to-rose-glow/10 border border-amber-glow/25 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[11px] uppercase tracking-wider text-amber-light font-bold">
                            Developer Details
                          </p>
                          <h3 className="text-base font-bold mt-0.5">Chimata Raghu Ram</h3>
                          <p className="text-xs text-white/60">
                            Designer & Full-Stack AI Developer
                          </p>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                        <span>GitHub: chimataraghuram</span>
                        <a
                          href={PORTFOLIO_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-glow/20 hover:bg-amber-glow/30 text-amber-light border border-amber-glow/30 font-semibold transition-all"
                        >
                          <span>Portfolio</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SettingsModal;
