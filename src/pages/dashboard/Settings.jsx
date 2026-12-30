import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Sun, Moon, Bell, CheckCircle } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { useTheme } from '../../context/ThemeContext';
import { roles } from '../../data/mockData';
import PageHeader from '../../components/ui/PageHeader';
import toast from 'react-hot-toast';

const roleConfig = {
    superAdmin: 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/25',
    zoneOfficer: 'bg-cyan-600 hover:bg-cyan-700 shadow-cyan-500/25',
    fieldInspector: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/25',
};

const roleBorderActive = {
    superAdmin: 'border-indigo-500 bg-indigo-500/5',
    zoneOfficer: 'border-cyan-500 bg-cyan-500/5',
    fieldInspector: 'border-emerald-500 bg-emerald-500/5',
};

export default function Settings() {
    const { dark, toggle } = useTheme();
    const { currentRole, switchRole } = useRole();

    // Notification preferences state
    const [notifications, setNotifications] = useState({
        critical: true,
        inspection: true,
        reports: false,
        analysis: true,
    });

    const toggleNotification = (key) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleSave = () => {
        toast.success('Settings saved successfully!', {
            icon: '✅',
            style: { background: '#1f2937', color: '#f9fafb', border: '1px solid #374151' },
        });
    };

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <PageHeader title="Settings" subtitle="Configure your dashboard preferences and access level" />

            {/* Role Switcher */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-900/60 rounded-2xl p-6 border border-gray-200 dark:border-gray-700/40"
            >
                <div className="flex items-center gap-3 mb-5">
                    <div className="p-2 bg-indigo-500/10 rounded-xl">
                        <Shield size={18} className="text-indigo-400" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">Role Simulation</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Switch roles to preview different access levels</p>
                    </div>
                </div>

                <div className="space-y-3">
                    {Object.values(roles).map((r) => (
                        <button
                            key={r.id}
                            onClick={() => switchRole(r.id)}
                            className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left group
                ${currentRole === r.id
                                    ? roleBorderActive[r.id]
                                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                                }`}
                        >
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg transition-transform group-hover:scale-105 ${roleConfig[r.id]}`}>
                                {r.avatar}
                            </div>
                            <div className="flex-1">
                                <div className="font-semibold text-gray-900 dark:text-white text-sm">{r.label}</div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{r.description}</div>
                                <div className="text-xs text-gray-400 mt-1">Zones: {r.zones ? r.zones.join(', ') : 'All'}</div>
                            </div>
                            {currentRole === r.id && (
                                <CheckCircle size={18} className="text-indigo-400 shrink-0" />
                            )}
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* Theme */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-gray-900/60 rounded-2xl p-6 border border-gray-200 dark:border-gray-700/40"
            >
                <div className="flex items-center gap-3 mb-5">
                    <div className="p-2 bg-amber-500/10 rounded-xl">
                        {dark ? <Moon size={18} className="text-amber-400" /> : <Sun size={18} className="text-amber-400" />}
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">Appearance</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Choose your preferred color scheme</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    {[
                        { label: 'Light Mode', value: false, icon: Sun },
                        { label: 'Dark Mode', value: true, icon: Moon },
                    ].map(({ label, value, icon: Icon }) => (
                        <button
                            key={label}
                            onClick={() => value !== dark && toggle()}
                            className={`flex-1 flex flex-col items-center gap-2.5 p-4 rounded-xl border-2 transition-all hover:bg-gray-50 dark:hover:bg-gray-800/50
                ${dark === value ? 'border-indigo-500 bg-indigo-500/5' : 'border-gray-200 dark:border-gray-700'}`}
                        >
                            <Icon size={20} className={dark === value ? 'text-indigo-400' : 'text-gray-400'} />
                            <span className={`text-sm font-medium ${dark === value ? 'text-indigo-400' : 'text-gray-500 dark:text-gray-400'}`}>{label}</span>
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* Notifications */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-gray-900/60 rounded-2xl p-6 border border-gray-200 dark:border-gray-700/40"
            >
                <div className="flex items-center gap-3 mb-5">
                    <div className="p-2 bg-red-500/10 rounded-xl">
                        <Bell size={18} className="text-red-400" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">Notification Preferences</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Configure alert thresholds</p>
                    </div>
                </div>
                <div className="space-y-4">
                    {[
                        { id: 'critical', label: 'Critical alerts (Risk Score ≥ 80)' },
                        { id: 'inspection', label: 'Inspection reminders' },
                        { id: 'reports', label: 'Weekly health reports' },
                        { id: 'analysis', label: 'AI analysis completion' },
                    ].map((item) => (
                        <div key={item.id} className="flex items-center justify-between">
                            <span className="text-sm text-gray-700 dark:text-gray-300">{item.label}</span>
                            <button
                                onClick={() => toggleNotification(item.id)}
                                className={`relative w-11 h-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${notifications[item.id] ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`}
                            >
                                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${notifications[item.id] ? 'translate-x-5' : 'translate-x-0.5'}`} />
                            </button>
                        </div>
                    ))}
                </div>
            </motion.div>

            <button
                onClick={handleSave}
                className="w-full sm:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-500/20 hover:scale-[1.02]"
            >
                Save Changes
            </button>
        </div>
    );
}
