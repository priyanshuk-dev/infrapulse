import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function StatCard({ icon: Icon, title, value, trend, trendValue, color = 'indigo', delay = 0 }) {
    const colorMap = {
        indigo: 'from-indigo-500/20 to-indigo-600/10 border-indigo-500/30 text-indigo-400',
        red: 'from-red-500/20 to-red-600/10 border-red-500/30 text-red-400',
        emerald: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 text-emerald-400',
        amber: 'from-amber-500/20 to-amber-600/10 border-amber-500/30 text-amber-400',
        cyan: 'from-cyan-500/20 to-cyan-600/10 border-cyan-500/30 text-cyan-400',
    };

    const iconBg = {
        indigo: 'bg-indigo-500/20 text-indigo-400',
        red: 'bg-red-500/20 text-red-400',
        emerald: 'bg-emerald-500/20 text-emerald-400',
        amber: 'bg-amber-500/20 text-amber-400',
        cyan: 'bg-cyan-500/20 text-cyan-400',
    };

    const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
    const trendColor = trend === 'up' ? 'text-red-400' : trend === 'down' ? 'text-emerald-400' : 'text-gray-400';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4 }}
            className={`relative rounded-2xl border bg-gradient-to-br p-6 overflow-hidden ${colorMap[color]} dark:bg-gray-900/60 bg-white/80 shadow-lg`}
        >
            {/* Background shimmer */}
            <div className="absolute inset-0 shimmer opacity-30 pointer-events-none" />

            <div className="relative flex items-start justify-between">
                <div className={`p-3 rounded-xl ${iconBg[color]}`}>
                    <Icon size={22} />
                </div>
                {trend && (
                    <div className={`flex items-center gap-1 text-sm font-medium ${trendColor}`}>
                        <TrendIcon size={14} />
                        <span>{trendValue}</span>
                    </div>
                )}
            </div>

            <div className="relative mt-4">
                <div className="text-3xl font-bold text-gray-900 dark:text-white">{value}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{title}</div>
            </div>
        </motion.div>
    );
}
