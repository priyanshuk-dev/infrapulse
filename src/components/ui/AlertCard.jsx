import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Clock, Zap } from 'lucide-react';

const riskColors = {
    Critical: 'text-red-400 bg-red-500/10 border-red-500/40',
    Warning: 'text-amber-400 bg-amber-500/10 border-amber-500/40',
    Healthy: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/40',
};

const statusConfig = {
    Pending: { icon: Clock, color: 'text-amber-400 bg-amber-500/15', label: 'Pending' },
    Resolved: { icon: CheckCircle, color: 'text-emerald-400 bg-emerald-500/15', label: 'Resolved' },
};

export default function AlertCard({ alert, delay = 0, onResolve }) {
    const isCritical = alert.riskScore >= 80;
    const status = statusConfig[alert.status] || statusConfig.Pending;
    const StatusIcon = status.icon;

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay, duration: 0.3 }}
            className={`relative rounded-xl border p-5 transition-all hover:shadow-lg
        ${isCritical
                    ? 'border-red-500/50 bg-red-500/5 dark:bg-red-950/20'
                    : 'border-gray-200 dark:border-gray-700/50 bg-white dark:bg-gray-800/50'
                }`}
        >
            {/* Critical left indicator */}
            {isCritical && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500 rounded-l-xl" />
            )}
            {isCritical && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500 rounded-l-xl animate-pulse" />
            )}

            <div className="flex items-start justify-between gap-4 pl-1">
                <div className="flex items-start gap-3">
                    <div className={`mt-0.5 p-2 rounded-lg ${isCritical ? 'bg-red-500/15' : 'bg-amber-500/10'}`}>
                        <AlertTriangle size={16} className={isCritical ? 'text-red-400' : 'text-amber-400'} />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-gray-900 dark:text-white text-sm">{alert.assetName}</span>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400">{alert.zone}</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{alert.alertType}</p>
                        <p className="text-xs text-gray-400 mt-1.5">
                            {new Date(alert.timestamp).toLocaleString('en-IN', {
                                dateStyle: 'medium', timeStyle: 'short'
                            })}
                        </p>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                    {/* Risk Score */}
                    <div className="flex items-center gap-1.5">
                        <Zap size={12} className={isCritical ? 'text-red-400' : 'text-amber-400'} />
                        <span className={`text-sm font-bold ${isCritical ? 'text-red-400' : 'text-amber-400'}`}>
                            {alert.riskScore}
                        </span>
                    </div>
                    {/* Status badge */}
                    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${status.color}`}>
                        <StatusIcon size={11} />
                        {status.label}
                    </div>
                    {/* Resolve Action */}
                    {alert.status !== 'Resolved' && onResolve && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onResolve();
                            }}
                            className="mt-1 px-3 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 text-xs font-medium rounded-lg border border-emerald-500/20 transition-colors"
                        >
                            Mark Resolved
                        </button>
                    )}
                </div>
            </div>

            {/* Risk bar */}
            <div className="mt-4 pl-1">
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>Risk Score</span>
                    <span>{alert.riskScore}/100</span>
                </div>
                <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${alert.riskScore}%` }}
                        transition={{ delay: delay + 0.3, duration: 0.6 }}
                        className={`h-full rounded-full ${alert.riskScore >= 80 ? 'bg-red-500' : alert.riskScore >= 50 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                    />
                </div>
            </div>
        </motion.div>
    );
}
