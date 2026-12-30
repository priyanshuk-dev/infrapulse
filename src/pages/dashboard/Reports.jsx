import { motion } from 'framer-motion';
import {
    FileBarChart2, Download, AlertTriangle, Activity,
    TrendingDown, Award, CheckCircle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { maintenancePriority, zoneHealthData, infrastructureAssets, alerts } from '../../data/mockData';
import PageHeader from '../../components/ui/PageHeader';
import RiskBadge from '../../components/ui/RiskBadge';
import { useRole } from '../../context/RoleContext';
import toast from 'react-hot-toast';

const urgencyColors = {
    Immediate: 'text-red-400 bg-red-500/10 border-red-500/20',
    High: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    Medium: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
};

const typeIcons = { Road: '🛣️', Water: '💧', Building: '🏢' };

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-gray-900 border border-gray-700/50 rounded-xl px-4 py-3 shadow-xl">
                <p className="text-gray-400 text-xs mb-1">{label}</p>
                {payload.map((p, i) => (
                    <p key={i} className="text-sm font-semibold" style={{ color: p.color }}>{p.name}: {p.value}</p>
                ))}
            </div>
        );
    }
    return null;
};

export default function Reports() {
    const { filterAssetsByRole } = useRole();
    const assets = filterAssetsByRole(infrastructureAssets);
    const criticalCount = assets.filter(a => a.riskLevel === 'Critical').length;
    const avgHealth = Math.round(assets.reduce((s, a) => s + a.healthScore, 0) / (assets.length || 1));

    const handleDownload = () => {
        toast.success('Report generation started — PDF will download shortly', {
            icon: '📄',
            style: {
                background: '#1f2937',
                color: '#f9fafb',
                border: '1px solid #374151',
            },
        });
    };

    return (
        <div className="space-y-6">
            <PageHeader title="Reports" subtitle="Infrastructure intelligence summary and maintenance priorities">
                <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-xl transition-colors shadow-lg shadow-indigo-500/20"
                >
                    <Download size={16} />
                    Download Report
                </button>
            </PageHeader>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                    { icon: AlertTriangle, label: 'Critical Assets', value: criticalCount, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
                    { icon: Activity, label: 'Health Index', value: `${avgHealth}/100`, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
                    { icon: TrendingDown, label: 'Avg Risk Score', value: `${100 - avgHealth}`, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
                ].map(({ icon: Icon, label, value, color, bg }, i) => (
                    <motion.div
                        key={label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={`flex items-center gap-4 p-5 rounded-2xl border ${bg} bg-white dark:bg-gray-900/60`}
                    >
                        <div className={`p-3 rounded-xl ${bg}`}>
                            <Icon size={22} className={color} />
                        </div>
                        <div>
                            <div className={`text-2xl font-bold ${color}`}>{value}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{label}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Zone health bar chart */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white dark:bg-gray-900/60 rounded-2xl p-6 border border-gray-200 dark:border-gray-700/40"
            >
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Zone Health Index</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-5">Average infrastructure health score by zone</p>
                <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={zoneHealthData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" strokeOpacity={0.5} />
                        <XAxis dataKey="zone" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="health" fill="#6366f1" radius={[6, 6, 0, 0]} name="Health Score" />
                    </BarChart>
                </ResponsiveContainer>
            </motion.div>

            {/* Maintenance Priority Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white dark:bg-gray-900/60 rounded-2xl border border-gray-200 dark:border-gray-700/40 overflow-hidden"
            >
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700/50 flex items-center gap-3">
                    <Award size={18} className="text-indigo-400" />
                    <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">Maintenance Priority Ranking</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Assets requiring immediate attention</p>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-gray-800/50">
                                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">Rank</th>
                                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">Asset</th>
                                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">Type</th>
                                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">Health</th>
                                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">Urgency</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                            {maintenancePriority.map((item, i) => (
                                <motion.tr
                                    key={item.rank}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 + i * 0.05 }}
                                    className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors"
                                >
                                    <td className="px-6 py-4">
                                        <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold
                      ${item.rank <= 3 ? 'bg-red-500/15 text-red-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                                            {item.rank}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">{item.asset}</td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-gray-500 dark:text-gray-400">{typeIcons[item.type]} {item.type}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="h-1.5 w-20 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${item.score < 30 ? 'bg-red-500' : item.score < 50 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                                                    style={{ width: `${item.score}%` }}
                                                />
                                            </div>
                                            <span className="text-xs text-gray-500">{item.score}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${urgencyColors[item.urgency]}`}>
                                            {item.urgency}
                                        </span>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
}
