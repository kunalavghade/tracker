import { GlassCard } from './ui/GlassCard';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const MOCK_DATA = [
    { name: 'Week 1', coding: 80, fitness: 60 },
    { name: 'Week 2', coding: 70, fitness: 90 },
    { name: 'Week 3', coding: 100, fitness: 50 },
    { name: 'Week 4', coding: 90, fitness: 80 },
];

export default function Stats() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header>
                <h2 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                    Monthly Overview
                </h2>
                <p className="text-slate-400 mt-2 font-medium">Your consistency across categories</p>
            </header>

            <GlassCard interactive={false} className="h-96 w-full p-8 flex flex-col">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    Coding vs Fitness Consistency
                </h3>

                <div className="flex-1 w-full min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={MOCK_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                            <Tooltip
                                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                contentStyle={{
                                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '12px',
                                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
                                }}
                            />
                            <Legend wrapperStyle={{ paddingTop: '20px' }} />
                            <Bar dataKey="coding" name="Coding" fill="#6366f1" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="fitness" name="Fitness" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </GlassCard>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <GlassCard interactive={false}>
                    <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wide">Best Streak</h4>
                    <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">14</span>
                        <span className="text-slate-400 font-medium">days</span>
                    </div>
                </GlassCard>

                <GlassCard interactive={false}>
                    <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wide">Total Goals Met</h4>
                    <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-4xl font-bold text-white">128</span>
                        <span className="text-slate-400 font-medium tracking-wide">all time</span>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
}
