import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Activity, Zap, ChevronRight, Building2, Droplets } from 'lucide-react';
import RiskBadge from './RiskBadge';

const typeIcons = { Road: '🛣️', Water: '💧', Building: '🏢' };

export default function AssetModal({ asset, onClose }) {
    if (!asset) return null;

    const healthColor = asset.healthScore >= 70 ? 'text-emerald-400'
        : asset.healthScore >= 40 ? 'text-amber-400'
            : 'text-red-400';

    const healthBg = asset.healthScore >= 70 ? 'bg-emerald-500'
        : asset.healthScore >= 40 ? 'bg-amber-500'
            : 'bg-red-500';

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700/50 overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className={`relative p-6 pb-4 ${asset.riskLevel === 'Critical' ? 'bg-gradient-to-r from-red-500/20 to-transparent'
                        : asset.riskLevel === 'Warning' ? 'bg-gradient-to-r from-amber-500/20 to-transparent'
                            : 'bg-gradient-to-r from-emerald-500/20 to-transparent'
                        }`}>
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                        >
                            <X size={16} className="text-gray-500 dark:text-gray-400" />
                        </button>
                        <div className="flex items-start gap-3">
                            <div className="text-3xl">{typeIcons[asset.type] || '📍'}</div>
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-tight">{asset.name}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">ID: {asset.id} · {asset.zone}</p>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4">
                        {/* Health Score */}
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Health Score</span>
                                <span className={`text-2xl font-bold ${healthColor}`}>{asset.healthScore}/100</span>
                            </div>
                            <div className="h-2.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${asset.healthScore}%` }}
                                    transition={{ delay: 0.2, duration: 0.8 }}
                                    className={`h-full rounded-full ${healthBg}`}
                                />
                            </div>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-xl p-3 bg-gray-50 dark:bg-gray-800/50">
                                <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                                    <Activity size={11} /> Asset Type
                                </div>
                                <div className="text-sm font-semibold text-gray-900 dark:text-white">{asset.type}</div>
                            </div>
                            <div className="rounded-xl p-3 bg-gray-50 dark:bg-gray-800/50">
                                <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                                    <MapPin size={11} /> Zone
                                </div>
                                <div className="text-sm font-semibold text-gray-900 dark:text-white">{asset.zone}</div>
                            </div>
                            <div className="rounded-xl p-3 bg-gray-50 dark:bg-gray-800/50">
                                <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                                    <Calendar size={11} /> Last Inspection
                                </div>
                                <div className="text-sm font-semibold text-gray-900 dark:text-white">
                                    {new Date(asset.lastInspection).toLocaleDateString('en-IN', { dateStyle: 'medium' })}
                                </div>
                            </div>
                            <div className="rounded-xl p-3 bg-gray-50 dark:bg-gray-800/50">
                                <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                                    <Zap size={11} /> Risk Level
                                </div>
                                <RiskBadge level={asset.riskLevel} />
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700/50 flex gap-3">
                        <button
                            onClick={onClose}
                            className="flex-1 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                            Close
                        </button>
                        <button className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium flex items-center justify-center gap-1.5 transition-colors">
                            Quick Action
                            <ChevronRight size={14} />
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
