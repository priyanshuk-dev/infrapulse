import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Sun, Moon, Menu, ChevronDown, User, Settings, LogOut, Shield } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useRole } from '../../context/RoleContext';
import { alerts } from '../../data/mockData';

const roleColors = {
    superAdmin: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
    zoneOfficer: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
    fieldInspector: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
};

export default function Navbar({ onMobileMenuOpen }) {
    const navigate = useNavigate();
    const { dark, toggle } = useTheme();
    const { role, currentRole, userProfile, alerts, logout } = useRole();
    const [profileOpen, setProfileOpen] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);

    const pendingAlerts = alerts.filter(a => a.status === 'Pending').slice(0, 4);

    return (
        <header className="sticky top-0 z-30 h-16 flex items-center px-4 lg:px-6 gap-4 border-b border-gray-200 dark:border-gray-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
            {/* Mobile hamburger */}
            <button
                onClick={onMobileMenuOpen}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400"
            >
                <Menu size={20} />
            </button>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Right controls */}
            <div className="flex items-center gap-2">
                {/* Role Badge */}
                <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${roleColors[currentRole]}`}>
                    <Shield size={12} />
                    {role.label}
                </div>

                {/* Theme toggle */}
                <button
                    onClick={toggle}
                    className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                    <motion.div
                        key={dark ? 'moon' : 'sun'}
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        transition={{ duration: 0.2 }}
                    >
                        {dark ? <Sun size={18} /> : <Moon size={18} />}
                    </motion.div>
                </button>

                {/* Notification Bell */}
                <div className="relative">
                    <button
                        onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
                        className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative"
                    >
                        <Bell size={18} />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                    </button>

                    <AnimatePresence>
                        {notifOpen && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                className="absolute right-0 top-full mt-2 w-72 sm:w-80 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700/50 overflow-hidden"
                            >
                                <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700/50 flex items-center justify-between">
                                    <span className="font-semibold text-gray-900 dark:text-white text-sm">Alerts</span>
                                    <span className="text-xs bg-red-500/15 text-red-400 px-2 py-0.5 rounded-full">{pendingAlerts.length} pending</span>
                                </div>
                                <div className="divide-y divide-gray-100 dark:divide-gray-800">
                                    {pendingAlerts.map(a => (
                                        <div key={a.id} className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{a.assetName}</p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{a.alertType}</p>
                                                </div>
                                                <span className="text-xs text-red-400 font-semibold">{a.riskScore}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700/50">
                                    <button
                                        onClick={() => { navigate('/dashboard/alerts'); setNotifOpen(false); }}
                                        className="text-xs text-indigo-500 hover:text-indigo-400 font-medium w-full text-left"
                                    >
                                        View all alerts →
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Profile Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                        className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                            {userProfile?.name
                                ? userProfile.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
                                : role.avatar}
                        </div>
                        <div className="hidden sm:block text-left">
                            <div className="text-sm font-medium text-gray-900 dark:text-white leading-none">{userProfile?.name || role.name}</div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-none">{role.label}</div>
                        </div>
                        <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
                    </button>

                    <AnimatePresence>
                        {profileOpen && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                className="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700/50 overflow-hidden"
                            >
                                <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700/50">
                                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{userProfile?.name || role.name}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{role.description}</p>
                                </div>
                                <div className="p-1">
                                    <button
                                        onClick={() => { navigate('/dashboard/profile'); setProfileOpen(false); }}
                                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                    >
                                        <User size={14} /> My Profile
                                    </button>
                                    <button
                                        onClick={() => { navigate('/dashboard/settings'); setProfileOpen(false); }}
                                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                    >
                                        <Settings size={14} /> Settings
                                    </button>
                                    <button
                                        onClick={() => { logout(); navigate('/'); setProfileOpen(false); }}
                                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-red-500 hover:bg-red-500/10 transition-colors"
                                    >
                                        <LogOut size={14} /> Sign Out
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </header>
    );
}
