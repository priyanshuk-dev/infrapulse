import { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Search, Activity, Thermometer, FlaskConical, Gauge } from 'lucide-react';
import { infrastructureAssets } from '../../data/mockData';
import RiskBadge from '../../components/ui/RiskBadge';
import AssetModal from '../../components/ui/AssetModal';
import PageHeader from '../../components/ui/PageHeader';
import { useRole } from '../../context/RoleContext';

// Simulated water quality metrics
const waterMetrics = {
    'W001': { ph: 7.1, turbidity: 3.8, chlorine: 1.1 },
    'W002': { ph: 8.6, turbidity: 12.4, chlorine: 0.3 },
    'W003': { ph: 7.3, turbidity: 1.2, chlorine: 1.5 },
    'W004': { ph: 7.8, turbidity: 5.6, chlorine: 0.8 },
    'W005': { ph: 7.0, turbidity: 0.8, chlorine: 1.4 },
};

const phStatus = (ph) => ph >= 6.5 && ph <= 8.5 ? 'Normal' : 'Abnormal';

export default function WaterSystems() {
    const { filterAssetsByRole } = useRole();
    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState(null);

    const waterAssets = filterAssetsByRole(infrastructureAssets).filter(a => a.type === 'Water');
    const filtered = waterAssets.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="space-y-6">
            <PageHeader title="Water Systems" subtitle={`${waterAssets.length} water infrastructure assets monitored`} />

            <div className="relative max-w-sm">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search water systems..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filtered.map((asset, i) => {
                    const metrics = waterMetrics[asset.id] || { ph: 7.2, turbidity: 2.0, chlorine: 1.2 };
                    return (
                        <motion.div
                            key={asset.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            onClick={() => setSelected(asset)}
                            className="bg-white dark:bg-gray-900/60 rounded-2xl p-5 border border-gray-200 dark:border-gray-700/50 cursor-pointer hover:border-cyan-500/40 hover:shadow-lg transition-all group"
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-start gap-3">
                                    <div className="p-2.5 bg-cyan-500/10 rounded-xl group-hover:bg-cyan-500/20 transition-colors">
                                        <Droplets size={18} className="text-cyan-400" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight">{asset.name}</h4>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{asset.id} · {asset.zone}</p>
                                    </div>
                                </div>
                                <RiskBadge level={asset.riskLevel} size="sm" />
                            </div>


                            {/* Health */}
                            <div className="mb-4">
                                <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                                    <span className="flex items-center gap-1"><Activity size={11} /> System Health</span>
                                    <span className="font-semibold">{asset.healthScore}/100</span>
                                </div>
                                <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${asset.healthScore >= 70 ? 'bg-cyan-500' : asset.healthScore >= 40 ? 'bg-amber-500' : 'bg-red-500'}`}
                                        style={{ width: `${asset.healthScore}%` }}
                                    />
                                </div>
                            </div>

                            {/* Water Metrics */}
                            <div className="grid grid-cols-3 gap-2">
                                {[
                                    { icon: FlaskConical, label: 'pH Level', value: metrics.ph, unit: '', normal: phStatus(metrics.ph) === 'Normal' },
                                    { icon: Gauge, label: 'Turbidity', value: metrics.turbidity, unit: ' NTU', normal: metrics.turbidity < 5 },
                                    { icon: Droplets, label: 'Chlorine', value: metrics.chlorine, unit: ' mg/L', normal: metrics.chlorine >= 0.5 && metrics.chlorine <= 2 },
                                ].map(({ icon: Icon, label, value, unit, normal }) => (
                                    <div key={label} className={`p-2.5 rounded-xl ${normal ? 'bg-cyan-500/5 border border-cyan-500/20' : 'bg-red-500/5 border border-red-500/20'}`}>
                                        <div className={`text-sm font-bold ${normal ? 'text-cyan-400' : 'text-red-400'}`}>{value}{unit}</div>
                                        <div className="text-xs text-gray-500 mt-0.5">{label}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {selected && <AssetModal asset={selected} onClose={() => setSelected(null)} />}
        </div>
    );
}
