import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard, Map, Navigation, Droplets, Brain,
    Bell, FileBarChart2, Settings, ChevronLeft, ChevronRight,
    Zap, Shield, LogOut
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useRole } from '../../context/RoleContext';

const navItems = [
    { path: '/dashboard/overview', label: 'Overview', icon: LayoutDashboard },
    { path: '/dashboard/heatmap', label: 'Risk Heatmap', icon: Map },
    { path: '/dashboard/roads', label: 'Roads', icon: Navigation },
    { path: '/dashboard/water', label: 'Water Systems', icon: Droplets },
    { path: '/dashboard/ai-analysis', label: 'AI Analysis', icon: Brain },
    { path: '/dashboard/alerts', label: 'Alerts', icon: Bell },
    { path: '/dashboard/reports', label: 'Reports', icon: FileBarChart2 },
    { path: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ mobileOpen, onMobileClose }) {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();
    const { logout } = useRole();

    const SidebarContent = () => (
        <div className={`flex flex-col h-full bg-gray-950 dark:bg-gray-950 border-r border-gray-800/50 transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'}`}>
            {/* Logo */}
            <div
                onClick={() => navigate('/')}
                className={`flex items-center gap-3 px-4 py-5 border-b border-gray-800/50 cursor-pointer hover:bg-gray-900/50 transition-colors ${collapsed ? 'justify-center' : ''}`}
            >
                <div className="p-2 bg-indigo-600 rounded-xl shrink-0">
                    <Zap size={18} className="text-white" />
                </div>
                <AnimatePresence>
                    {!collapsed && (
                        <motion.div
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: 'auto' }}
                            exit={{ opacity: 0, width: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="font-bold text-white text-base whitespace-nowrap">InfraPulse</div>
                            <div className="text-xs text-gray-500 whitespace-nowrap">AI Civic Intelligence</div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
                {navItems.map(({ path, label, icon: Icon }) => (
                    <NavLink
                        key={path}
                        to={path}
                        onClick={onMobileClose}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative
              ${isActive
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                                : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
                            }
              ${collapsed ? 'justify-center' : ''}`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <Icon size={18} className="shrink-0" />
                                <AnimatePresence>
                                    {!collapsed && (
                                        <motion.span
                                            initial={{ opacity: 0, width: 0 }}
                                            animate={{ opacity: 1, width: 'auto' }}
                                            exit={{ opacity: 0, width: 0 }}
                                            className="text-sm font-medium whitespace-nowrap overflow-hidden"
                                        >
                                            {label}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                                {collapsed && (
                                    <div className="absolute left-full ml-2 px-2.5 py-1 bg-gray-800 text-white text-xs rounded-lg whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 pointer-events-none">
                                        {label}
                                    </div>
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div className="px-2 py-4 border-t border-gray-800/50 space-y-1">
                <button
                    onClick={() => { logout(); navigate('/'); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/60 transition-all ${collapsed ? 'justify-center' : ''}`}
                >
                    <LogOut size={18} className="shrink-0" />
                    <AnimatePresence>
                        {!collapsed && (
                            <motion.span
                                initial={{ opacity: 0, width: 0 }}
                                animate={{ opacity: 1, width: 'auto' }}
                                exit={{ opacity: 0, width: 0 }}
                                className="text-sm font-medium whitespace-nowrap overflow-hidden"
                            >
                                Back to Home
                            </motion.span>
                        )}
                    </AnimatePresence>
                </button>

                {/* Collapse toggle - desktop only */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className={`w-full hidden lg:flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-500 hover:text-gray-300 hover:bg-gray-800/40 transition-all ${collapsed ? 'justify-center' : ''}`}
                >
                    {collapsed ? <ChevronRight size={16} /> : <><ChevronLeft size={16} /><span className="text-xs">Collapse</span></>}
                </button>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop */}
            <div className="hidden lg:block h-screen sticky top-0 shrink-0">
                <SidebarContent />
            </div>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
                            onClick={onMobileClose}
                        />
                        <motion.div
                            initial={{ x: -280 }}
                            animate={{ x: 0 }}
                            exit={{ x: -280 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            className="fixed left-0 top-0 bottom-0 z-50 lg:hidden"
                        >
                            <SidebarContent />
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
