export default function RiskBadge({ level, size = 'md' }) {
    const config = {
        Critical: 'bg-red-500/15 text-red-400 border border-red-500/30',
        Warning: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
        Healthy: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
    };

    const sizes = {
        sm: 'text-xs px-2 py-0.5',
        md: 'text-xs px-2.5 py-1',
        lg: 'text-sm px-3 py-1.5',
    };

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full font-medium ${config[level] || config.Warning} ${sizes[size]}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${level === 'Critical' ? 'bg-red-400' : level === 'Healthy' ? 'bg-emerald-400' : 'bg-amber-400'
                } ${level === 'Critical' ? 'animate-pulse' : ''}`} />
            {level}
        </span>
    );
}
