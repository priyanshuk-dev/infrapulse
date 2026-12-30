import { motion } from 'framer-motion';
import { User, Mail, Briefcase, MapPin, Calendar, Shield, Edit2 } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import PageHeader from '../../components/ui/PageHeader';

export default function Profile() {
    const { role, currentRole, userProfile } = useRole();

    // Use dynamic user data from context
    const userData = {
        email: userProfile?.email || 'user@infrapulse.city',
        location: userProfile?.location || 'Unknown Location',
        joinDate: userProfile?.joinDate || 'September 2024',
        bio: userProfile?.bio || 'No bio available.',
        department: currentRole === 'superAdmin' ? 'Executive Operations' : 'Field Operations'
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <PageHeader title="My Profile" subtitle="Manage your account details and preferences" />

            {/* Profile Header Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-900/60 rounded-2xl p-6 border border-gray-200 dark:border-gray-700/40 relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-90"></div>

                <div className="relative pt-16 px-4 flex flex-col sm:flex-row items-center sm:items-end gap-6">
                    <div className="bg-white dark:bg-gray-900 p-1.5 rounded-2xl shadow-xl">
                        <div className="w-24 h-24 sm:w-32 sm:h-32 bg-indigo-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-4xl sm:text-5xl font-bold text-indigo-600 dark:text-indigo-400">
                            {userProfile?.name
                                ? userProfile.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
                                : role.avatar}
                        </div>
                    </div>

                    <div className="flex-1 text-center sm:text-left mb-2">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{userProfile?.name || role.name}</h2>
                        <div className="flex items-center justify-center sm:justify-start gap-2 mt-1 text-gray-500 dark:text-gray-400">
                            <Briefcase size={16} />
                            <span>{role.label}</span>
                            <span className="mx-1">•</span>
                            <span className="text-indigo-500 font-medium">{userData.department}</span>
                        </div>
                    </div>

                    <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors mb-2">
                        <Edit2 size={16} /> Edit Profile
                    </button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Details Column */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="md:col-span-1 space-y-6"
                >
                    <div className="bg-white dark:bg-gray-900/60 rounded-2xl p-6 border border-gray-200 dark:border-gray-700/40">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            <User size={18} className="text-indigo-500" /> Personal Details
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-gray-500 uppercase font-bold tracking-wider">Role</label>
                                <div className="flex items-center gap-2 mt-1 text-gray-700 dark:text-gray-300">
                                    <Shield size={16} className="text-indigo-400" />
                                    {role.label}
                                </div>
                            </div>
                            <div>
                                <label className="text-xs text-gray-500 uppercase font-bold tracking-wider">Email</label>
                                <div className="flex items-center gap-2 mt-1 text-gray-700 dark:text-gray-300 break-all">
                                    <Mail size={16} className="text-gray-400" />
                                    {userData.email}
                                </div>
                            </div>
                            <div>
                                <label className="text-xs text-gray-500 uppercase font-bold tracking-wider">Location</label>
                                <div className="flex items-center gap-2 mt-1 text-gray-700 dark:text-gray-300">
                                    <MapPin size={16} className="text-gray-400" />
                                    {userData.location}
                                </div>
                            </div>
                            <div>
                                <label className="text-xs text-gray-500 uppercase font-bold tracking-wider">Joined</label>
                                <div className="flex items-center gap-2 mt-1 text-gray-700 dark:text-gray-300">
                                    <Calendar size={16} className="text-gray-400" />
                                    {userData.joinDate}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Activity / Bio Column */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="md:col-span-2 space-y-6"
                >
                    <div className="bg-white dark:bg-gray-900/60 rounded-2xl p-6 border border-gray-200 dark:border-gray-700/40">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-3">About</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            {userData.bio}
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-900/60 rounded-2xl p-6 border border-gray-200 dark:border-gray-700/40">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-5">Recent Activity</h3>
                        <div className="space-y-6">
                            {[
                                { action: 'Updated risk threshold settings', time: '2 hours ago', icon: Edit2, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                                { action: 'Downloaded weekly integrity report', time: 'Yesterday', icon: Briefcase, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                                { action: 'Logged in from new device', time: '3 days ago', icon: MapPin, color: 'text-amber-500', bg: 'bg-amber-500/10' }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${item.bg} ${item.color}`}>
                                        <item.icon size={18} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-gray-900 dark:text-white">{item.action}</div>
                                        <div className="text-xs text-gray-500 mt-1">{item.time}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
