import { motion } from 'framer-motion';
import {
    LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
    Activity, AlertTriangle, BarChart2, Bell,
    Building2, TrendingDown, CheckCircle, Layers
} from 'lucide-react';
import StatCard from '../../components/ui/StatCard';
import PageHeader from '../../components/ui/PageHeader';
import { riskTrendData, issueDistributionData, monthlyDegradationData, infrastructureAssets, alerts } from '../../data/mockData';
import { useRole } from '../../context/RoleContext';

const COLORS = ['#ef4444', '#06b6d4', '#f59e0b', '#8b5cf6', '#10b981'];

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

export default function Overview() {
    const { filterAssetsByRole, filterAlertsByRole, currentRole, role } = useRole();
    const assets = filterAssetsByRole(infrastructureAssets);
    const filteredAlerts = filterAlertsByRole(alerts);

    const critical = assets.filter(a => a.riskLevel === 'Critical').length;
    const avgHealth = Math.round(assets.reduce((s, a) => s + a.healthScore, 0) / (assets.length || 1));
    const activeAlerts = filteredAlerts.filter(a => a.status === 'Pending').length;

    return (
        <div className="space-y-6">
            <PageHeader
                title="Overview"
                subtitle={`Viewing: ${role.description}`}
            />

            {/* Role Banner */}
            {currentRole !== 'superAdmin' && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm"
                >
                    <Activity size={16} />
                    <span>Showing filtered data for <strong>{role.label}</strong> — {role.description}</span>
                </motion.div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <StatCard icon={Layers} title="Total Assets Monitored" value={assets.length} color="indigo" trend="up" trendValue="+3 this month" delay={0} />
                <StatCard icon={AlertTriangle} title="Critical Issues" value={critical} color="red" trend="up" trendValue={`+${critical > 3 ? 2 : 1}`} delay={0.1} />
                <StatCard icon={Activity} title="Avg Health Score" value={`${avgHealth}/100`} color="emerald" trend="down" trendValue="-4 pts" delay={0.2} />
                <StatCard icon={Bell} title="Active Alerts" value={activeAlerts} color="amber" trend="up" trendValue={`${activeAlerts} pending`} delay={0.3} />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Line Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="xl:col-span-2 bg-white dark:bg-gray-900/60 rounded-2xl p-6 border border-gray-200 dark:border-gray-700/40 shadow-sm"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white">Risk Score Trend</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">City-wide average infrastructure risk</p>
                        </div>
                        <span className="text-xs bg-indigo-500/10 text-indigo-400 px-2.5 py-1 rounded-full">Last 12 Months</span>
                    </div>
                    <ResponsiveContainer width="100%" height={220}>
                        <LineChart data={riskTrendData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" strokeOpacity={0.5} />
                            <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} domain={[40, 85]} />
                            <Tooltip content={<CustomTooltip />} />
                            <Line
                                type="monotone"
                                dataKey="score"
                                stroke="#6366f1"
                                strokeWidth={2.5}
                                dot={{ fill: '#6366f1', strokeWidth: 0, r: 4 }}
                                activeDot={{ r: 6, fill: '#818cf8' }}
                                name="Risk Score"
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Pie Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-white dark:bg-gray-900/60 rounded-2xl p-6 border border-gray-200 dark:border-gray-700/40 shadow-sm"
                >
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Issue Distribution</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">By infrastructure type</p>
                    <ResponsiveContainer width="100%" height={180}>
                        <PieChart>
                            <Pie
                                data={issueDistributionData}
                                cx="50%"
                                cy="50%"
                                innerRadius={55}
                                outerRadius={80}
                                paddingAngle={3}
                                dataKey="value"
                            >
                                {issueDistributionData.map((entry, index) => (
                                    <Cell key={index} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-2 mt-2">
                        {issueDistributionData.map((item, i) => (
                            <div key={i} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-gray-600 dark:text-gray-400">{item.name}</span>
                                </div>
                                <span className="font-semibold text-gray-900 dark:text-white">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Bar Chart */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white dark:bg-gray-900/60 rounded-2xl p-6 border border-gray-200 dark:border-gray-700/40 shadow-sm"
            >
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">Monthly Degradation Analysis</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">New issues reported per category</p>
                    </div>
                    <span className="text-xs bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-full">Last 6 Months</span>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={monthlyDegradationData} barCategoryGap="35%">
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" strokeOpacity={0.5} />
                        <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend wrapperStyle={{ paddingTop: 16, fontSize: 12 }} />
                        <Bar dataKey="roads" fill="#ef4444" radius={[4, 4, 0, 0]} name="Roads" />
                        <Bar dataKey="water" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Water" />
                        <Bar dataKey="buildings" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Buildings" />
                    </BarChart>
                </ResponsiveContainer>
            </motion.div>
        </div>
    );
}
