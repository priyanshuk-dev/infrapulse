import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navigation, Search, Activity, Map } from 'lucide-react';
import { infrastructureAssets } from '../../data/mockData';
import RiskBadge from '../../components/ui/RiskBadge';
import AssetModal from '../../components/ui/AssetModal';
import PageHeader from '../../components/ui/PageHeader';
import { useRole } from '../../context/RoleContext';

export default function Roads() {
    const { filterAssetsByRole } = useRole();
    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState(null);

    const roads = filterAssetsByRole(infrastructureAssets).filter(a => a.type === 'Road');
    const filtered = roads.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="space-y-6">
            <PageHeader title="Roads" subtitle={`${roads.length} road assets monitored`} />

            {/* Search */}
            <div className="relative max-w-sm">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search roads..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500"
                />
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map((asset, i) => (
                    <motion.div
                        key={asset.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => setSelected(asset)}
                        className="bg-white dark:bg-gray-900/60 rounded-2xl p-5 border border-gray-200 dark:border-gray-700/50 cursor-pointer hover:border-indigo-500/40 hover:shadow-lg transition-all group"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-start gap-3">
                                <div className="p-2.5 bg-indigo-500/10 rounded-xl group-hover:bg-indigo-500/20 transition-colors">
                                    <Navigation size={18} className="text-indigo-400" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight">{asset.name}</h4>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{asset.id} · {asset.zone}</p>
                                </div>
                            </div>
                            <RiskBadge level={asset.riskLevel} size="sm" />
                        </div>

                        <div>
                            <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                                <span className="flex items-center gap-1"><Activity size={11} /> Health Score</span>
                                <span className="font-semibold">{asset.healthScore}/100</span>
                            </div>
                            <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all ${asset.healthScore >= 70 ? 'bg-emerald-500' : asset.healthScore >= 40 ? 'bg-amber-500' : 'bg-red-500'}`}
                                    style={{ width: `${asset.healthScore}%` }}
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-1.5 mt-3 text-xs text-gray-400">
                            <Map size={11} />
                            Last inspected: {new Date(asset.lastInspection).toLocaleDateString('en-IN', { dateStyle: 'medium' })}
                        </div>
                    </motion.div>
                ))}
            </div>

            {selected && <AssetModal asset={selected} onClose={() => setSelected(null)} />}
        </div>
    );
}
