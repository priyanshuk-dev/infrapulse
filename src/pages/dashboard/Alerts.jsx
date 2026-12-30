import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, AlertTriangle } from 'lucide-react';
import AlertCard from '../../components/ui/AlertCard';
import PageHeader from '../../components/ui/PageHeader';
import { useRole } from '../../context/RoleContext';

const FILTERS = ['All', 'Critical', 'Warning', 'Resolved'];

export default function Alerts() {
    const [filter, setFilter] = useState('All');
    const { alerts: allAlerts, filterAlertsByRole, resolveAlert } = useRole();
    const roleAlerts = filterAlertsByRole(allAlerts);

    const filtered = roleAlerts.filter(a => {
        if (filter === 'All') return true;
        if (filter === 'Critical') return a.riskScore >= 80;
        if (filter === 'Warning') return a.riskScore >= 50 && a.riskScore < 80;
        if (filter === 'Resolved') return a.status === 'Resolved';
        return true;
    });

    const criticalCount = roleAlerts.filter(a => a.riskScore >= 80).length;
    const pendingCount = roleAlerts.filter(a => a.status === 'Pending').length;

    return (
        <div className="space-y-6">
            <PageHeader
                title="Alerts"
                subtitle={`${pendingCount} pending alerts require attention`}
            >
                <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400">
                    <AlertTriangle size={14} />
                    {criticalCount} Critical
                </div>
            </PageHeader>

            {/* Filter Tabs */}
            <div className="flex gap-2 flex-wrap">
                {FILTERS.map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === f
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                            : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-indigo-400/40'
                            }`}
                    >
                        {f}
                        <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${filter === f ? 'bg-white/20' : 'bg-gray-100 dark:bg-gray-700'}`}>
                            {f === 'All' ? roleAlerts.length
                                : f === 'Critical' ? roleAlerts.filter(a => a.riskScore >= 80).length
                                    : f === 'Warning' ? roleAlerts.filter(a => a.riskScore >= 50 && a.riskScore < 80).length
                                        : roleAlerts.filter(a => a.status === 'Resolved').length
                            }
                        </span>
                    </button>
                ))}
            </div>

            {/* Alert List */}
            <div className="space-y-3">
                {filtered.length === 0 ? (
                    <div className="text-center py-16 text-gray-400">
                        <AlertTriangle size={40} className="mx-auto mb-3 opacity-30" />
                        <p>No alerts in this category</p>
                    </div>
                ) : (
                    filtered.map((alert, i) => (
                        <AlertCard
                            key={alert.id}
                            alert={alert}
                            delay={i * 0.05}
                            onResolve={() => resolveAlert(alert.id)}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
