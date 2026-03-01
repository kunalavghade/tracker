import React, { useState } from 'react';
import { format } from 'date-fns';
import { Code, GitCommit, Brain, Activity, Dumbbell, CodeSquare } from 'lucide-react';
import { GlassCard } from './ui/GlassCard';
import { motion } from 'framer-motion';
import { CalendarHeatmapCard } from './CalendarHeatmapCard';

// Mock initial state for local development
const GOALS = [
    { id: 'leetcode', label: 'LeetCode (1)', icon: CodeSquare, category: 'coding' },
    { id: 'codeforces', label: 'Codeforces (1)', icon: Code, category: 'coding' },
    { id: 'git', label: 'Git Commit (1)', icon: GitCommit, category: 'coding' },
    { id: 'ai', label: 'AI Learning (1 hr)', icon: Brain, category: 'coding' },
    { id: 'steps', label: '10,000 Steps', icon: Activity, category: 'fitness' },
    { id: 'pushups', label: '100 Pushups', icon: Dumbbell, category: 'fitness' },
];

export default function Dashboard() {
    const [completed, setCompleted] = useState<Record<string, boolean>>({});

    const toggleGoal = (id: string, e: React.MouseEvent) => {
        // Prevent default to avoid double fire
        e.preventDefault();
        setCompleted(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const today = new Date();
    const progress = Math.round((Object.values(completed).filter(Boolean).length / GOALS.length) * 100) || 0;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        Daily Checklist
                    </h2>
                    <p className="text-slate-400 mt-2 font-medium">
                        {format(today, 'EEEE, MMMM do, yyyy')}
                    </p>
                </div>
                <div className="text-right">
                    <div className="text-3xl font-bold text-white">{progress}%</div>
                    <p className="text-sm text-slate-400 uppercase tracking-wider font-semibold">Completed</p>
                </div>
            </header>

            {/* Progress Bar */}
            <GlassCard interactive={false} className="p-4 rounded-full">
                <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                </div>
            </GlassCard>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {GOALS.map(goal => {
                    const isDone = completed[goal.id];
                    const Icon = goal.icon;

                    return (
                        <GlassCard
                            key={goal.id}
                            onClick={(e) => toggleGoal(goal.id, e)}
                            className={`cursor-pointer group flex items-center justify-between transition-all duration-300 ${isDone ? 'border-indigo-500/50 bg-indigo-500/10' : ''
                                }`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl transition-colors duration-300 ${isDone ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700'
                                    }`}>
                                    <Icon size={24} />
                                </div>
                                <div>
                                    <h3 className={`font-semibold transition-colors duration-300 ${isDone ? 'text-white' : 'text-slate-300'}`}>
                                        {goal.label}
                                    </h3>
                                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mt-1">
                                        {goal.category}
                                    </p>
                                </div>
                            </div>

                            {/* Custom Checkbox */}
                            <motion.div
                                className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${isDone ? 'border-indigo-500 bg-indigo-500' : 'border-slate-600 bg-transparent'
                                    }`}
                                whileTap={{ scale: 0.8 }}
                                layout
                            >
                                {isDone && (
                                    <motion.svg
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="w-4 h-4 text-white"
                                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </motion.svg>
                                )}
                            </motion.div>
                        </GlassCard>
                    );
                })}
            </div>

            <div className="pt-4">
                <CalendarHeatmapCard />
            </div>
        </div>
    );
}
