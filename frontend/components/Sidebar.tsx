import React, { useState, useEffect, useRef } from 'react';
import { MessageSquarePlus, History, X, PanelLeft, MoreVertical, Edit2, Trash2, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatSession } from '../types';
import { PORTFOLIO_URL } from '../constants';

// Helper function to group sessions by date
const groupSessionsByDate = (sessions: ChatSession[]) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const last7Days = new Date(today);
    last7Days.setDate(last7Days.getDate() - 7);

    const groups: { [key: string]: ChatSession[] } = {
        'Today': [],
        'Yesterday': [],
        'Last 7 Days': [],
        'Older': []
    };

    sessions.forEach(session => {
        const date = new Date(session.updatedAt || session.createdAt); // Fallback to createdAt if updatedAt missing
        if (date.toDateString() === today.toDateString()) {
            groups['Today'].push(session);
        } else if (date.toDateString() === yesterday.toDateString()) {
            groups['Yesterday'].push(session);
        } else if (date > last7Days) {
            groups['Last 7 Days'].push(session);
        } else {
            groups['Older'].push(session);
        }
    });

    return groups;
};

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onNewChat: () => void;
    sessions: ChatSession[];
    currentSessionId: string | null;
    onSwitchSession: (id: string) => void;
    onDeleteSession: (id: string) => void;
    onRenameSession: (id: string, newTitle: string) => void;
    onOpen: () => void;
    onOpenSettings: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
    isOpen,
    onClose,
    onNewChat,
    sessions,
    currentSessionId,
    onSwitchSession,
    onDeleteSession,
    onRenameSession,
    onOpen,
    onOpenSettings
}) => {
    const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
    const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
    const [editTitle, setEditTitle] = useState("");
    const menuRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setActiveMenuId(null);
                // Also save rename if clicking outside
                if (editingSessionId) {
                    saveRename();
                }
            }
        };

        if (activeMenuId || editingSessionId) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [activeMenuId, editingSessionId, editTitle]);

    useEffect(() => {
        if (editingSessionId && inputRef.current) {
            inputRef.current.focus();
        }
    }, [editingSessionId]);

    const handleRenameStart = (e: React.MouseEvent, session: ChatSession) => {
        e.stopPropagation();
        setActiveMenuId(null);
        setEditingSessionId(session.id);
        setEditTitle(session.title);
    };

    const saveRename = () => {
        if (editingSessionId && editTitle.trim()) {
            onRenameSession(editingSessionId, editTitle.trim());
        }
        setEditingSessionId(null);
        setEditTitle("");
    };

    const handleRenameKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            saveRename();
        }
    };

    const handleDelete = (e: React.MouseEvent, sessionId: string) => {
        e.stopPropagation();
        setActiveMenuId(null);
        if (window.confirm("Are you sure you want to delete this chat?")) {
            onDeleteSession(sessionId);
        }
    };

    const toggleMenu = (e: React.MouseEvent, sessionId: string) => {
        e.stopPropagation();
        setActiveMenuId(activeMenuId === sessionId ? null : sessionId);
    };


    return (
        <>
            {/* 🌑 Sidebar Overlay - Mobile Only */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden pointer-events-auto"
                        onClick={onClose}
                    />
                )}
            </AnimatePresence>

            {/* 🔮 SIDEBAR */}
            <motion.aside 
                layout
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className={`
                    fixed inset-y-0 left-0 z-50 h-full sidebar-glass overflow-hidden will-change-[width,transform]
                    rounded-r-3xl lg:rounded-3xl lg:my-3 lg:ml-3 lg:h-[calc(100%-1.5rem)]
                    border border-amber-glow/25
                    lg:relative lg:z-auto
                    ${isOpen
                        ? 'translate-x-0 w-[280px]'
                        : '-translate-x-full lg:translate-x-0 lg:w-[72px]'}
                `}
            >
                <div className={`flex flex-col h-full ${isOpen ? 'p-6' : 'p-2 py-4 items-center'} justify-between`}>

                    {/* TOP SECTION - Flex Grow to fill space */}
                    <div className="flex flex-col flex-1 min-h-0 w-full">

                        {/* 1. Header Row (Toggle + Brand) */}
                        <div className={`flex w-full mb-6 ${isOpen ? 'items-center justify-between flex-row-reverse' : 'flex-col items-center gap-6'}`}>

                            {/* Toggle Button - Adaptive Behavior */}
                            <button
                                onClick={isOpen ? onClose : onOpen}
                                className={`
                                    relative mt-4 flex justify-center items-center
                                    p-2 text-white/70 hover:text-white transition-all duration-200 
                                    ${isOpen ? 'opacity-100' : 'opacity-100'}
                                `}
                                title={isOpen ? "Collapse Sidebar" : "Expand Sidebar"}
                            >
                                <PanelLeft size={24} className={!isOpen ? "rotate-180" : ""} />
                            </button>

                            {/* Divider after Toggle (Mini Mode Only) */}
                            {!isOpen && (
                                <div className="w-8 h-[1px] bg-white/10"></div>
                            )}

                            {/* Branding */}
                            {isOpen && (
                                <div className="flex flex-col transition-all duration-300 items-start pl-1">
                                    <h1 className="text-xl font-bold bg-gradient-to-r from-amber-light to-rose-glow bg-clip-text text-transparent whitespace-nowrap overflow-hidden animate-fade-in">
                                        TECHBOY AI
                                    </h1>
                                </div>
                            )}
                        </div>

                        {/* 2. New Chat Button (Expanded Mode Only) */}
                        {isOpen && (
                            <motion.button
                                whileHover={{ scale: 1.02, y: -1 }}
                                whileTap={{ scale: 0.97 }}
                                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                onClick={onNewChat}
                                className="jelly-btn flex items-center gap-2 rounded-2xl text-white font-bold shadow-lg transition-all duration-300 relative group overflow-hidden w-full py-3.5 mb-4 pl-5 justify-start"
                            >
                                <MessageSquarePlus size={18} className="flex-shrink-0" />
                                <span className="whitespace-nowrap">New Chat</span>
                            </motion.button>
                        )}

                        {/* 3. Session List - Scrollable Area */}
                        {isOpen ? (
                            <div className="flex-1 overflow-y-auto space-y-4 scrollbar-none pr-1 pb-4 min-h-0" ref={menuRef}>
                                <div className="flex items-center gap-2 px-2 mb-2 text-[10px] font-black text-white/70 uppercase tracking-[0.2em]">
                                    <History size={12} />
                                    <span>Chat History</span>
                                </div>

                                {Object.entries(groupSessionsByDate(sessions)).map(([label, groupSessions]) => (
                                    groupSessions.length > 0 && (
                                        <div key={label} className="mb-4">
                                            <div className="px-2 mb-2 text-[10px] font-bold text-white/40 uppercase tracking-wider sticky top-0 bg-[#0a0508]/80 backdrop-blur-sm z-10 py-1">
                                                {label}
                                            </div>
                                            <div className="space-y-2">
                                                {groupSessions.map((session) => (
                                                    <div key={session.id} className="relative">
                                                        <button
                                                            onClick={() => onSwitchSession(session.id)}
                                                            className={`group w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border ${currentSessionId === session.id
                                                                ? 'bg-white/10 text-white border-amber-500/30 shadow-[0_4px_20px_rgba(0,0,0,0.2)]'
                                                                : 'border-transparent text-white/60 hover:bg-white/5 hover:text-white hover:border-white/5'
                                                                }`}
                                                        >
                                                            {editingSessionId === session.id ? (
                                                                <input
                                                                    ref={inputRef}
                                                                    type="text"
                                                                    value={editTitle}
                                                                    onChange={(e) => setEditTitle(e.target.value)}
                                                                    onKeyDown={handleRenameKeyDown}
                                                                    onBlur={saveRename}
                                                                    onClick={(e) => e.stopPropagation()}
                                                                    className="bg-transparent text-white outline-none w-full truncate border-b border-white/20 pb-0.5"
                                                                />
                                                            ) : (
                                                                <span className="truncate flex-1 text-left pr-2">{session.title}</span>
                                                            )}
                                                            <div
                                                                onClick={(e) => toggleMenu(e, session.id)}
                                                                className={`p-1.5 rounded-lg hover:bg-white/10 transition-all duration-200 ${activeMenuId === session.id ? 'opacity-100 bg-white/10 text-white' : 'opacity-0 group-hover:opacity-100'
                                                                    }`}
                                                            >
                                                                <MoreVertical size={14} />
                                                            </div>
                                                        </button>

                                                        {/* Dropdown Menu */}
                                                        {activeMenuId === session.id && (
                                                            <div className="absolute right-0 top-full mt-1 w-32 z-50 overflow-hidden rounded-xl border border-white/10 bg-[#1a1016]/95 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] animate-fade-in origin-top-right">
                                                                <div className="py-1">
                                                                    <button
                                                                        onClick={(e) => handleRenameStart(e, session)}
                                                                        className="w-full flex items-center gap-2 px-4 py-2 text-xs text-white/80 hover:bg-white/10 hover:text-white transition-colors text-left"
                                                                    >
                                                                        <Edit2 size={12} />
                                                                        Rename
                                                                    </button>
                                                                    <button
                                                                        onClick={(e) => handleDelete(e, session.id)}
                                                                        className="w-full flex items-center gap-2 px-4 py-2 text-xs text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors text-left border-t border-white/5"
                                                                    >
                                                                        <Trash2 size={12} />
                                                                        Delete
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )
                                ))}
                            </div>
                        ) : (
                            <div className="w-full flex flex-col items-center gap-6">
                                {/* Mini Session Indicators */}
                                {sessions.slice(0, 5).map((session) => (
                                    <button
                                        key={session.id}
                                        onClick={() => onSwitchSession(session.id)}
                                        className={`
                                            w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 relative group
                                            ${currentSessionId === session.id
                                                ? 'bg-amber-glow/20 text-amber-glow shadow-[0_0_10px_rgba(255,154,60,0.2)]'
                                                : 'text-white/30 hover:bg-white/5 hover:text-white'}
                                        `}
                                        title={session.title}
                                    >
                                        {currentSessionId === session.id ? (
                                            <div className="w-2 h-2 rounded-full bg-current animate-pulse-slow" />
                                        ) : (
                                            <div className="w-1.5 h-1.5 rounded-full bg-current" />
                                        )}

                                        {/* Tooltip */}
                                        <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2 py-1 bg-black/80 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50 max-w-[150px] truncate">
                                            {session.title}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* BOTTOM SECTION: Settings */}
                    <div className={`mt-auto pt-4 border-t border-white/10 transition-all duration-300 ${isOpen ? 'w-full' : 'flex justify-center'}`}>
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                            onClick={onOpenSettings}
                            className={`
                                flex items-center rounded-2xl transition-all duration-300 relative group overflow-hidden
                                bg-gradient-to-r from-amber-glow/20 to-rose-glow/15 hover:from-amber-glow/35 hover:to-rose-glow/25
                                backdrop-blur-md border border-amber-glow/30 text-amber-light shadow-[0_8px_24px_rgba(255,154,60,0.18)]
                                ${isOpen
                                    ? 'w-full gap-3 px-4 py-3.5 font-semibold text-sm justify-start'
                                    : 'w-11 h-11 justify-center rounded-2xl'}
                            `}
                            title={isOpen ? "" : "Settings"}
                        >
                            <Settings size={18} className="flex-shrink-0 group-hover:rotate-45 transition-transform duration-300" />
                            {isOpen && (
                                <span className="whitespace-nowrap">Settings</span>
                            )}

                            {/* Tooltip */}
                            {!isOpen && (
                                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1 bg-black/85 border border-white/10 text-white text-[11px] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                                    Settings
                                </div>
                            )}
                        </motion.button>
                    </div>
                </div>
            </motion.aside >
        </>
    );
};

export default Sidebar;
