import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    Zap, ArrowRight, Play, Clock, TrendingUp, DollarSign,
    Brain, Activity, Map, Bell, BarChart2, Shield,
    CheckCircle, Twitter, Linkedin, Github, ChevronRight,
    Navigation, Droplets, Building2, Star, Users, Globe, X
} from 'lucide-react';

// ── Legal modal content ──────────────────────────────────────────────────
const legalContent = {
    'Terms of Service': `Last updated: February 2026\n\nBy using InfraPulse, you agree to these Terms of Service. InfraPulse is provided for municipal and government infrastructure management purposes. Unauthorized use, data extraction, or reverse engineering is strictly prohibited. All data processed through the platform remains the property of the respective municipal authority. InfraPulse Technologies reserves the right to suspend accounts that violate these terms.`,
    'Privacy Policy': `Last updated: February 2026\n\nInfraPulse collects infrastructure sensor data, user activity logs, and authentication credentials solely to provide platform services. We do not sell personal data. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). You may request data deletion by contacting privacy@infrapulse.in.`,
    'Cookie Policy': `InfraPulse uses strictly necessary cookies for session authentication and platform functionality. We also use analytics cookies (opt-in) to improve the user experience. You can manage cookie preferences in Settings → Privacy. Disabling analytics cookies does not affect core platform features.`,
    'Security': `InfraPulse maintains SOC 2 Type II compliance and undergoes annual third-party penetration testing. Infrastructure data is stored in ISO 27001-certified data centers located in India. To report a security vulnerability, contact security@infrapulse.in. We follow a 90-day responsible disclosure policy.`,
};

const features = [
    { icon: Brain, title: 'Road Damage Detection', desc: 'AI vision model detects cracks, potholes, and surface failures with 96%+ accuracy.', color: 'indigo' },
    { icon: Droplets, title: 'Water Quality Monitoring', desc: 'Real-time analysis of pH, turbidity, chlorine levels with anomaly alerts.', color: 'cyan' },
    { icon: Activity, title: 'Infrastructure Risk Scoring', desc: 'AI-computed 0–100 health index for every asset with predictive degradation curves.', color: 'emerald' },
    { icon: Bell, title: 'Real-time Alerts', desc: 'Instant notifications for critical failures with escalation workflows.', color: 'amber' },
    { icon: BarChart2, title: 'Smart Analytics Dashboard', desc: 'Visual intelligence across all zones with trend analysis and degradation forecasting.', color: 'purple' },
    { icon: Map, title: 'Geo-based Risk Heatmap', desc: 'Interactive city map showing risk concentration with clickable asset details.', color: 'rose' },
];

const problems = [
    { icon: Clock, title: 'Delayed Manual Inspections', desc: 'Traditional inspection cycles take 6–18 months, missing critical early-stage damage.', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
    { icon: Bell, title: 'Reactive Complaint-based Systems', desc: 'Infrastructure failures are reported only after citizen complaints, long after damage begins.', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
    { icon: DollarSign, title: 'Rising Maintenance Costs', desc: 'Unplanned emergency repairs cost 3–5× more than proactive scheduled maintenance.', color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20' },
];

const solutions = [
    { icon: Brain, title: 'AI Damage Detection', desc: 'Computer vision models trained on 10M+ infrastructure images.' },
    { icon: Activity, title: 'Health Score (0–100)', desc: 'Composite score from multiple AI sensors and historical data.' },
    { icon: Bell, title: 'Predictive Alerts', desc: 'ML-powered predictions 3–6 months before critical failure.' },
    { icon: Map, title: 'Risk Heatmap', desc: 'Live geographic visualization of infrastructure risk concentration.' },
];

const stats = [
    { value: '2,400+', label: 'Assets Monitored', icon: Building2 },
    { value: '94.7%', label: 'Detection Accuracy', icon: Brain },
    { value: '12 Cities', label: 'Deployed', icon: Globe },
    { value: '₹48Cr+', label: 'Maintenance Saved', icon: TrendingUp },
];

const colorMap = {
    indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    rose: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};

// Map each Platform link to its dashboard route
const platformRoutes = {
    'Overview': '/dashboard/overview',
    'Risk Heatmap': '/dashboard/heatmap',
    'AI Analysis': '/dashboard/ai-analysis',
    'Alerts': '/dashboard/alerts',
    'Reports': '/dashboard/reports',
};

// Map each Company link to a page section id or action
const companyActions = {
    'About': () => window.scrollTo({ top: 0, behavior: 'smooth' }),
    'Blog': () => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }),
    'Careers': () => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' }),
    'Press': () => document.getElementById('problems')?.scrollIntoView({ behavior: 'smooth' }),
    'Contact': () => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' }),
};

// Social media URLs
const socialLinks = {
    Twitter: 'https://twitter.com',
    Linkedin: 'https://linkedin.com',
    Github: 'https://github.com',
};

// Accordion wrapper — collapses on mobile, always open on desktop
function FooterAccordion({ title, children }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="border-b border-white/5 md:border-none">
            {/* Mobile header — tappable */}
            <button
                className="md:hidden w-full flex items-center justify-between py-3 text-sm font-semibold text-white"
                onClick={() => setOpen(o => !o)}
            >
                {title}
                <motion.span
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-gray-500"
                >
                    ▾
                </motion.span>
            </button>
            {/* Desktop header — always visible */}
            <h4 className="hidden md:block font-semibold text-white text-sm mb-3">{title}</h4>
            {/* Links — visible always on desktop, toggled on mobile */}
            <motion.ul
                initial={false}
                animate={{
                    height: open ? 'auto' : 0,
                    opacity: open ? 1 : 0,
                }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="overflow-hidden md:!h-auto md:!opacity-100 space-y-2 pb-3 md:pb-0"
            >
                {children}
            </motion.ul>
        </div>
    );
}

export default function LandingPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [legalModal, setLegalModal] = useState(null); // null | 'Terms of Service' | etc.

    const handleGetStarted = () => {
        if (email.trim()) {
            navigate('/login');
        } else {
            navigate('/login');
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden">
            {/* ---- NAVBAR ---- */}
            <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-gray-950/80 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="p-1.5 bg-indigo-600 rounded-lg">
                            <Zap size={16} className="text-white" />
                        </div>
                        <span className="font-bold text-lg">InfraPulse</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-8 text-sm text-gray-400">
                        <a href="#problems" className="hover:text-white transition-colors">Problem</a>
                        <a href="#solution" className="hover:text-white transition-colors">Solution</a>
                        <a href="#features" className="hover:text-white transition-colors">Features</a>
                        <a href="#footer" className="hover:text-white transition-colors">Contact</a>
                    </nav>
                    <div className="flex items-center gap-3">
                        <button onClick={() => navigate('/login')} className="text-sm text-gray-400 hover:text-white transition-colors">
                            Sign In
                        </button>
                        <button
                            onClick={() => navigate('/dashboard/overview')}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-sm font-medium rounded-lg transition-colors"
                        >
                            Dashboard
                        </button>
                    </div>
                </div>
            </header>

            {/* ---- HERO ---- */}
            <section className="relative pt-32 pb-24 px-6 overflow-hidden">
                {/* Grid bg */}
                <div className="absolute inset-0 grid-bg opacity-100" />
                {/* Gradient orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />

                <div className="relative max-w-5xl mx-auto text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-sm mb-8"
                    >
                        <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" />
                        AI-Powered Smart City Infrastructure
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6"
                    >
                        <span className="text-white">AI Powered Civic</span>
                        <br />
                        <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                            Infrastructure Intelligence
                        </span>
                    </motion.h1>

                    {/* Subheading */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
                    >
                        Real-time monitoring and predictive analysis of roads, water quality, and public assets.
                        Built for modern municipal authorities and smart city administrators.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                    >
                        <button
                            onClick={() => navigate('/dashboard/overview')}
                            className="group flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 rounded-xl font-semibold text-base shadow-xl shadow-indigo-500/25 transition-all hover:scale-105"
                        >
                            Request Demo
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => navigate('/dashboard/overview')}
                            className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all"
                        >
                            <Play size={16} className="text-indigo-400" />
                            View Live Dashboard
                        </button>
                    </motion.div>

                    {/* Stats row */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6"
                    >
                        {stats.map(({ value, label, icon: Icon }, i) => (
                            <div key={i} className="text-center">
                                <div className="text-2xl md:text-3xl font-black text-white">{value}</div>
                                <div className="text-sm text-gray-500 mt-1">{label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ---- PROBLEMS ---- */}
            <section id="problems" className="py-24 px-6 border-t border-white/5">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/10 text-red-400 text-sm mb-4">
                            The Problem
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Old infrastructure,<br />old methods
                        </h2>
                        <p className="text-gray-400 text-lg max-w-xl mx-auto">
                            Municipal infrastructure management is broken. Here's what's costing cities billions.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {problems.map((p, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className={`p-6 rounded-2xl border ${p.bg} bg-gray-900/50`}
                            >
                                <div className={`p-3 rounded-xl ${p.bg} w-fit mb-4`}>
                                    <p.icon size={22} className={p.color} />
                                </div>
                                <h3 className="font-bold text-white text-lg mb-2">{p.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---- SOLUTION ---- */}
            <section id="solution" className="py-24 px-6 border-t border-white/5">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-sm mb-6">
                                The Solution
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                                Proactive intelligence,<br />not reactive repairs
                            </h2>
                            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                InfraPulse uses computer vision, sensor fusion, and machine learning
                                to give municipalities a unified, predictive view of all infrastructure assets.
                            </p>
                            <button
                                onClick={() => navigate('/dashboard/overview')}
                                className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl font-semibold transition-colors shadow-lg shadow-emerald-500/20"
                            >
                                See It In Action <ChevronRight size={18} />
                            </button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            {solutions.map((s, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-gray-900/50 hover:border-indigo-500/30 transition-colors"
                                >
                                    <div className="p-2.5 bg-indigo-500/10 rounded-xl shrink-0">
                                        <s.icon size={18} className="text-indigo-400" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white mb-1">{s.title}</h4>
                                        <p className="text-sm text-gray-400">{s.desc}</p>
                                    </div>
                                    <CheckCircle size={16} className="text-emerald-400 shrink-0 mt-1" />
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ---- FEATURES ---- */}
            <section id="features" className="py-24 px-6 border-t border-white/5">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-400 text-sm mb-4">
                            Platform Features
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Everything you need to<br />manage smart infrastructure
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                whileHover={{ y: -4 }}
                                className={`p-6 rounded-2xl border bg-gray-900/50 hover:shadow-xl transition-all cursor-pointer group ${colorMap[f.color]}`}
                            >
                                <div className={`p-3 rounded-xl ${colorMap[f.color]} w-fit mb-4`}>
                                    <f.icon size={22} />
                                </div>
                                <h3 className="font-bold text-white text-base mb-2">{f.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---- CTA Banner ---- */}
            <section className="py-24 px-6 border-t border-white/5">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-12 rounded-3xl bg-gradient-to-br from-indigo-600/20 to-cyan-600/10 border border-indigo-500/20"
                    >
                        <h2 className="text-4xl font-bold text-white mb-4">Ready to transform your city?</h2>
                        <p className="text-gray-400 mb-8">Join 12+ cities already using InfraPulse to build smarter infrastructure.</p>
                        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="your@municipality.gov.in"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 text-sm"
                            />
                            <button
                                onClick={handleGetStarted}
                                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap"
                            >
                                Get Started
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ---- FOOTER ---- */}
            <footer id="footer" className="border-t border-white/5 py-12 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-0 md:gap-8 mb-6 md:mb-10">
                        <div className="col-span-1 md:col-span-1 pb-6 md:pb-0 border-b border-white/5 md:border-none mb-2 md:mb-0">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="p-1.5 bg-indigo-600 rounded-lg">
                                    <Zap size={14} className="text-white" />
                                </div>
                                <span className="font-bold">InfraPulse</span>
                            </div>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                AI-powered civic infrastructure intelligence for smart cities.
                            </p>
                        </div>
                        {/* Platform Column */}
                        <FooterAccordion title="Platform">
                            {['Overview', 'Risk Heatmap', 'AI Analysis', 'Alerts', 'Reports'].map(link => (
                                <li key={link}>
                                    <button
                                        onClick={() => navigate(platformRoutes[link])}
                                        className="text-sm text-gray-500 hover:text-white transition-colors text-left w-full py-0.5"
                                    >
                                        {link}
                                    </button>
                                </li>
                            ))}
                        </FooterAccordion>

                        {/* Company Column */}
                        <FooterAccordion title="Company">
                            {['About', 'Blog', 'Careers', 'Press', 'Contact'].map(link => (
                                <li key={link}>
                                    <button
                                        onClick={companyActions[link]}
                                        className="text-sm text-gray-500 hover:text-white transition-colors text-left w-full py-0.5"
                                    >
                                        {link}
                                    </button>
                                </li>
                            ))}
                        </FooterAccordion>

                        {/* Legal Column */}
                        <FooterAccordion title="Legal">
                            {['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Security'].map(link => (
                                <li key={link}>
                                    <button
                                        onClick={() => setLegalModal(link)}
                                        className="text-sm text-gray-500 hover:text-white transition-colors text-left w-full py-0.5"
                                    >
                                        {link}
                                    </button>
                                </li>
                            ))}
                        </FooterAccordion>
                    </div>


                    {/* Bottom bar */}
                    <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-gray-600">© 2026 InfraPulse Technologies. All rights reserved.</p>
                        <div className="flex items-center gap-4">
                            {[
                                { Icon: Twitter, name: 'Twitter', url: 'https://twitter.com' },
                                { Icon: Linkedin, name: 'Linkedin', url: 'https://linkedin.com' },
                                { Icon: Github, name: 'Github', url: 'https://github.com' },
                            ].map(({ Icon, name, url }) => (
                                <a
                                    key={name}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded-lg text-gray-600 hover:text-gray-300 hover:bg-white/5 transition-colors"
                                    aria-label={name}
                                >
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </footer>

            {/* ── Legal Modal ───────────────────────────────────────── */}
            {legalModal && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
                    onClick={() => setLegalModal(null)}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        onClick={e => e.stopPropagation()}
                        className="w-full max-w-lg bg-gray-900 border border-white/10 rounded-2xl p-6 shadow-2xl"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-white font-bold text-lg">{legalModal}</h3>
                            <button
                                onClick={() => setLegalModal(null)}
                                className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-white/10 transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <div className="text-sm text-gray-400 leading-relaxed whitespace-pre-line max-h-72 overflow-y-auto pr-1">
                            {legalContent[legalModal]}
                        </div>
                        <button
                            onClick={() => setLegalModal(null)}
                            className="mt-6 w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-sm font-semibold transition-colors"
                        >
                            Close
                        </button>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
