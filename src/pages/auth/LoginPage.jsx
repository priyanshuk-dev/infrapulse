import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Zap, Shield, Key } from 'lucide-react';
import toast from 'react-hot-toast';
import { useRole } from '../../context/RoleContext';
import { roles } from '../../data/mockData';

export default function LoginPage() {
    const navigate = useNavigate();
    const { login } = useRole();
    const [selectedRole, setSelectedRole] = useState('superAdmin');
    const [step, setStep] = useState('details'); // 'details' | 'otp'
    const [loading, setLoading] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        otp: ''
    });

    const handleSendOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch('/api/auth/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: formData.email })
            });
            const data = await res.json();

            if (res.ok) {
                setStep('otp');
                toast.success(`OTP sent to ${formData.email}`);
            } else {
                toast.error(data.error || 'Failed to send OTP');
            }
        } catch (err) {
            toast.error('Network error. Check console.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch('/api/auth/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: formData.email, otp: formData.otp })
            });
            const data = await res.json();

            if (res.ok) {
                toast.success('Login Successful!');
                // Simulate profile creation
                login({
                    name: formData.name,
                    email: formData.email,
                    role: selectedRole
                });
                setTimeout(() => navigate('/dashboard/overview'), 1000);
            } else {
                toast.error(data.error || 'Invalid OTP');
            }
        } catch (err) {
            toast.error('Verification failed');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleBack = () => {
        setStep('details');
        setFormData({ ...formData, otp: '' });
    };

    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
            {/* Background */}
            <div className="absolute inset-0 grid-bg opacity-50" />
            <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-indigo-600/15 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-cyan-600/10 rounded-full blur-3xl" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative w-full max-w-md"
            >
                {/* Card */}
                <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden">
                    {/* Logo */}
                    <div className="flex items-center gap-2.5 mb-8">
                        <div className="p-2 bg-indigo-600 rounded-xl">
                            <Zap size={20} className="text-white" />
                        </div>
                        <div>
                            <div className="font-bold text-white text-lg">InfraPulse</div>
                            <div className="text-xs text-gray-500">AI Civic Intelligence Platform</div>
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold text-white mb-1">
                        {step === 'details' ? 'Create Profile' : 'Verify Identity'}
                    </h2>
                    <p className="text-gray-400 text-sm mb-6">
                        {step === 'details' ? 'Set up your account to access the dashboard' : `Enter the 6-digit code sent to ${formData.email}`}
                    </p>

                    <form onSubmit={step === 'details' ? handleSendOTP : handleVerifyOTP} className="space-y-4">

                        <AnimatePresence mode="wait">
                            {step === 'details' ? (
                                <motion.div
                                    key="details"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-4"
                                >
                                    {/* Name */}
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5">Full Name</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-indigo-500"
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5">Email (for OTP)</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-indigo-500"
                                            placeholder="your@municipality.in"
                                            required
                                        />
                                    </div>

                                    {/* Role Selector */}
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5">
                                            <Shield size={12} className="inline mr-1" />
                                            Select Role
                                        </label>
                                        <div className="space-y-2">
                                            {Object.values(roles).map((r) => (
                                                <button
                                                    key={r.id}
                                                    type="button"
                                                    onClick={() => setSelectedRole(r.id)}
                                                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border transition-all text-left
                                  ${selectedRole === r.id
                                                            ? 'border-indigo-500 bg-indigo-500/10'
                                                            : 'border-gray-700 hover:border-gray-600 bg-gray-800/30'
                                                        }`}
                                                >
                                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold ${r.id === 'superAdmin' ? 'bg-indigo-600' : r.id === 'zoneOfficer' ? 'bg-cyan-600' : 'bg-emerald-600'
                                                        }`}>
                                                        {r.avatar}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-medium text-white">{r.label}</div>
                                                        <div className="text-xs text-gray-500">{r.description}</div>
                                                    </div>
                                                    {selectedRole === r.id && (
                                                        <div className="ml-auto w-2 h-2 bg-indigo-400 rounded-full" />
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="otp"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                >
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5">One-Time Password</label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                maxLength={6}
                                                value={formData.otp}
                                                onChange={e => setFormData({ ...formData, otp: e.target.value.replace(/\D/g, '') })}
                                                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white text-xl font-mono tracking-[0.5em] text-center placeholder-gray-600 focus:outline-none focus:border-indigo-500 focus:bg-indigo-500/5"
                                                placeholder="000000"
                                                autoFocus
                                                required
                                            />
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                                                <Key size={18} />
                                            </div>
                                        </div>
                                        <p className="text-center text-xs text-gray-500 mt-3">
                                            We sent a code to <span className="text-gray-300">{formData.email}</span>
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-70 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-500/20 mt-4"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    {step === 'details' ? 'Sending OTP...' : 'Verifying...'}
                                </span>
                            ) : (
                                step === 'details' ? 'Continue with Email' : 'Verify & Access Dashboard'
                            )}
                        </button>

                        {step === 'otp' && (
                            <button
                                type="button"
                                onClick={handleBack}
                                className="w-full py-2 text-xs text-gray-500 hover:text-white transition-colors"
                            >
                                ← Back to details
                            </button>
                        )}
                    </form>

                    {step === 'details' && (
                        <p className="text-center text-xs text-gray-600 mt-5">
                            Secure access protected by OTP verification
                        </p>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
