import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, CircleMarker, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { infrastructureAssets } from '../../data/mockData';
import AssetModal from '../../components/ui/AssetModal';
import RiskBadge from '../../components/ui/RiskBadge';
import PageHeader from '../../components/ui/PageHeader';
import { useRole } from '../../context/RoleContext';
import { Map, Layers, AlertTriangle, CheckCircle, Activity } from 'lucide-react';

const riskColors = {
    Critical: '#ef4444',
    Warning: '#f59e0b',
    Healthy: '#10b981',
};

const riskFillOpacity = {
    Critical: 0.7,
    Warning: 0.5,
    Healthy: 0.4,
};

// Heatmap circles drawn as multiple rings per critical asset
function HeatmapOverlay({ assets }) {
    const map = useMap();
    return (
        <>
            {assets.filter(a => a.riskLevel === 'Critical').map(asset => (
                <CircleMarker
                    key={`heat-${asset.id}`}
                    center={[asset.lat, asset.lng]}
                    radius={40}
                    pathOptions={{
                        color: 'transparent',
                        fillColor: '#ef4444',
                        fillOpacity: 0.08,
                    }}
                />
            ))}
            {assets.filter(a => a.riskLevel === 'Warning').map(asset => (
                <CircleMarker
                    key={`heat-warn-${asset.id}`}
                    center={[asset.lat, asset.lng]}
                    radius={30}
                    pathOptions={{
                        color: 'transparent',
                        fillColor: '#f59e0b',
                        fillOpacity: 0.07,
                    }}
                />
            ))}
        </>
    );
}

export default function RiskHeatmap() {
    const { filterAssetsByRole } = useRole();
    const [selectedAsset, setSelectedAsset] = useState(null);
    const [filter, setFilter] = useState('All');

    const allAssets = filterAssetsByRole(infrastructureAssets);
    const filtered = filter === 'All' ? allAssets : allAssets.filter(a => a.riskLevel === filter);

    const counts = {
        Critical: allAssets.filter(a => a.riskLevel === 'Critical').length,
        Warning: allAssets.filter(a => a.riskLevel === 'Warning').length,
        Healthy: allAssets.filter(a => a.riskLevel === 'Healthy').length,
    };

    return (
        <div className="space-y-4 h-full">
            <PageHeader title="Risk Heatmap" subtitle="Real-time infrastructure risk visualization across the city" />

            {/* Stats bar */}
            <div className="grid grid-cols-3 gap-3">
                {[
                    { label: 'Critical Zones', count: counts.Critical, color: 'red', icon: AlertTriangle },
                    { label: 'Warning Zones', count: counts.Warning, color: 'amber', icon: Activity },
                    { label: 'Healthy Assets', count: counts.Healthy, color: 'emerald', icon: CheckCircle },
                ].map(({ label, count, color, icon: Icon }) => (
                    <motion.div
                        key={label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl border bg-white dark:bg-gray-900/60
              border-${color}-500/30 bg-${color}-500/5`}
                    >
                        <Icon size={16} className={`text-${color}-400`} />
                        <div>
                            <div className={`text-xl font-bold text-${color}-400`}>{count}</div>
                            <div className="text-xs text-gray-500">{label}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Filter */}
            <div className="flex gap-2">
                {['All', 'Critical', 'Warning', 'Healthy'].map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${filter === f
                                ? 'bg-indigo-600 text-white'
                                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-indigo-500/40'
                            }`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* Map */}
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700/50 shadow-xl"
                style={{ height: '520px' }}
            >
                <MapContainer
                    center={[19.076, 72.877]}
                    zoom={12}
                    style={{ height: '100%', width: '100%' }}
                    zoomControl={true}
                >
                    <TileLayer
                        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                    />

                    <HeatmapOverlay assets={allAssets} />

                    {filtered.map(asset => (
                        <CircleMarker
                            key={asset.id}
                            center={[asset.lat, asset.lng]}
                            radius={10}
                            pathOptions={{
                                color: riskColors[asset.riskLevel],
                                fillColor: riskColors[asset.riskLevel],
                                fillOpacity: riskFillOpacity[asset.riskLevel],
                                weight: 2,
                            }}
                            eventHandlers={{ click: () => setSelectedAsset(asset) }}
                        >
                        </CircleMarker>
                    ))}
                </MapContainer>
            </motion.div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 text-sm">
                {Object.entries(riskColors).map(([level, color]) => (
                    <div key={level} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                        <span className="text-gray-600 dark:text-gray-400">{level}</span>
                    </div>
                ))}
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400 opacity-30" />
                    <span className="text-gray-600 dark:text-gray-400">Risk Concentration</span>
                </div>
            </div>

            {/* Asset Modal */}
            {selectedAsset && (
                <AssetModal asset={selectedAsset} onClose={() => setSelectedAsset(null)} />
            )}
        </div>
    );
}
