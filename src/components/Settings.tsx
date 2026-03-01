import { useState } from 'react';
import { GlassCard } from './ui/GlassCard';
import { Save } from 'lucide-react';

export default function Settings() {
    const [targetSteps, setTargetSteps] = useState(10000);
    const [targetPushups, setTargetPushups] = useState(100);

    const handleSave = () => {
        // In a real app, save to Firebase here
        alert("Settings saved!");
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500 max-w-2xl mx-auto">
            <header>
                <h2 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                    Settings
                </h2>
                <p className="text-slate-400 mt-2 font-medium">Customize your daily goals and preferences</p>
            </header>

            <GlassCard interactive={false} className="space-y-6">
                <h3 className="text-lg font-semibold border-b border-white/10 pb-4">Daily Targets</h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Target Steps</label>
                        <input
                            type="number"
                            value={targetSteps}
                            onChange={(e) => setTargetSteps(Number(e.target.value))}
                            className="glass-input w-full"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Target Pushups</label>
                        <input
                            type="number"
                            value={targetPushups}
                            onChange={(e) => setTargetPushups(Number(e.target.value))}
                            className="glass-input w-full"
                        />
                    </div>
                </div>

                <button
                    onClick={handleSave}
                    className="w-full glass-button mt-6 flex items-center justify-center gap-2 py-3 text-white font-medium bg-indigo-500/20 hover:bg-indigo-500/30 border-indigo-500/30"
                >
                    <Save size={18} />
                    Save Changes
                </button>
            </GlassCard>

            <GlassCard interactive={false} className="space-y-6 border-red-500/20">
                <h3 className="text-lg font-semibold text-red-400 border-b border-white/10 pb-4">Danger Zone</h3>
                <p className="text-sm text-slate-400">Permanently delete all of your activity history.</p>
                <button className="glass-button w-full py-3 text-red-400 font-medium hover:bg-red-500/10 border-red-500/20">
                    Reset Progress
                </button>
            </GlassCard>
        </div>
    );
}
