import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Upload, X, Brain, AlertTriangle, CheckCircle, Info,
    Camera, Eye, Loader2, RefreshCw, ShieldAlert, Wrench,
    Clock, DollarSign, ChevronDown, ChevronUp, Key, ExternalLink,
    Navigation, Droplets, Building2, Zap, CheckSquare
} from 'lucide-react';
import { analyzeImage } from '../../services/aiVision';
import PageHeader from '../../components/ui/PageHeader';
import PixelScanner from '../../components/ui/PixelScanner';

// ─── Constants ────────────────────────────────────────────────────────────────
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_SIZE_MB = 10;
const MIN_DIM = 100;

const severityConfig = {
    Critical: { color: 'text-red-400', bg: 'bg-red-500/15 border-red-500/30', bar: 'bg-red-500', dot: 'bg-red-400' },
    High: { color: 'text-orange-400', bg: 'bg-orange-500/15 border-orange-500/30', bar: 'bg-orange-400', dot: 'bg-orange-400' },
    Medium: { color: 'text-amber-400', bg: 'bg-amber-500/15 border-amber-500/30', bar: 'bg-amber-400', dot: 'bg-amber-400' },
    Low: { color: 'text-emerald-400', bg: 'bg-emerald-500/15 border-emerald-500/30', bar: 'bg-emerald-400', dot: 'bg-emerald-400' },
};

const conditionConfig = {
    Critical: 'text-red-400 bg-red-500/10 border-red-500/20',
    Poor: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
    Fair: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    Good: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
};

const infraIcons = {
    road: Navigation,
    water: Droplets,
    building: Building2,
    bridge: Zap,
    other: Brain,
};

// ─── Collapsible ──────────────────────────────────────────────────────────────
function Collapsible({ title, icon: Icon, iconColor, children, defaultOpen = false }) {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div className="rounded-xl border border-gray-200 dark:border-gray-700/50 overflow-hidden">
            <button
                onClick={() => setOpen(o => !o)}
                className="w-full flex items-center justify-between px-4 py-2.5 bg-gray-50 dark:bg-gray-800/60 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
                <div className={`flex items-center gap-2 text-xs font-semibold ${iconColor}`}>
                    <Icon size={13} /> {title}
                </div>
                {open ? <ChevronUp size={13} className="text-gray-400" /> : <ChevronDown size={13} className="text-gray-400" />}
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="p-4">{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}




// ─── Main Component ────────────────────────────────────────────────────────────
export default function AIAnalysis() {
    const [image, setImage] = useState(null);
    const [fileName, setFileName] = useState('');
    const [file, setFile] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [statusMsg, setStatusMsg] = useState('');
    const [result, setResult] = useState(null);
    const [rejection, setRejection] = useState(null);
    const [apiError, setApiError] = useState(null);
    const [dragOver, setDragOver] = useState(false);
    const [countdown, setCountdown] = useState(0);   // >0 = auto-retry pending
    const inputRef = useRef();
    const countdownRef = useRef(null);

    // ── File selection ────────────────────────────────────────────────────────
    const handleFile = useCallback((f) => {
        if (!f) return;
        setRejection(null);
        setApiError(null);
        setResult(null);

        if (!ALLOWED_TYPES.includes(f.type)) {
            setRejection({ reason: 'Unsupported file type', detail: `"${f.name}" is not an image. Please upload JPG, PNG, WEBP, or GIF.` });
            return;
        }
        if (f.size / 1024 / 1024 > MAX_SIZE_MB) {
            setRejection({ reason: 'File too large', detail: `${(f.size / 1024 / 1024).toFixed(1)} MB exceeds the 10 MB limit.` });
            return;
        }

        const url = URL.createObjectURL(f);
        const img = new Image();
        img.onload = () => {
            if (img.width < MIN_DIM || img.height < MIN_DIM) {
                setRejection({ reason: 'Image too small', detail: `${img.width}×${img.height}px is below the minimum ${MIN_DIM}×${MIN_DIM}px.` });
                URL.revokeObjectURL(url);
                return;
            }
            setImage(url);
            setFileName(f.name);
            setFile(f);
        };
        img.onerror = () => {
            setRejection({ reason: 'Corrupt file', detail: `"${f.name}" could not be loaded.` });
            URL.revokeObjectURL(url);
        };
        img.src = url;
    }, []);

    // ── Auto-retry countdown ─────────────────────────────────────────────────
    const startCountdown = (seconds, onComplete) => {
        setCountdown(seconds);
        let remaining = seconds;
        countdownRef.current = setInterval(() => {
            remaining -= 1;
            setCountdown(remaining);
            if (remaining <= 0) {
                clearInterval(countdownRef.current);
                countdownRef.current = null;
                onComplete();
            }
        }, 1000);
    };

    const cancelCountdown = () => {
        if (countdownRef.current) {
            clearInterval(countdownRef.current);
            countdownRef.current = null;
        }
        setCountdown(0);
    };

    // ── Run Analysis via Gemini ───────────────────────────────────────────────
    const runAnalysis = async () => {
        if (!file) return;
        cancelCountdown();
        setAnalyzing(true);
        setResult(null);
        setRejection(null);
        setApiError(null);
        setProgress(0);

        const steps = [
            [5, 30, 'Encoding image for AI model…'],
            [30, 65, 'Gemini Vision is analysing content…'],
            [65, 90, 'Identifying damage patterns…'],
            [90, 99, 'Generating structured report…'],
        ];
        let prog = 0, stepIdx = 0;
        const ticker = setInterval(() => {
            const [, end, msg] = steps[stepIdx] || steps[steps.length - 1];
            prog = Math.min(prog + (Math.random() * 4 + 1), end);
            setProgress(prog);
            setStatusMsg(msg);
            if (prog >= end && stepIdx < steps.length - 1) stepIdx++;
        }, 160);

        try {
            const geminiResult = await analyzeImage(file);
            clearInterval(ticker);
            setProgress(100);
            setStatusMsg('Report ready.');
            await new Promise(r => setTimeout(r, 400));

            if (!geminiResult.isInfrastructure) {
                setRejection({
                    isContent: true,
                    reason: 'No infrastructure detected in this image',
                    detail: geminiResult.rejectionReason || 'This image does not appear to contain any infrastructure asset.',
                    detected: geminiResult.detectedContent,
                });
            } else {
                setResult(geminiResult);
            }
        } catch (err) {
            clearInterval(ticker);
            const msg = err.message || '';
            // Auto-retry on per-minute rate limit
            if (msg.startsWith('RATE_LIMIT')) {
                setStatusMsg('');
                setProgress(0);
                setAnalyzing(false);
                startCountdown(62, runAnalysis); // 62s to be safe
            } else {
                setApiError(msg);
                setAnalyzing(false);
                setProgress(0);
                setStatusMsg('');
            }
        }
    };

    // ── Reset ─────────────────────────────────────────────────────────────────
    const reset = () => {
        setImage(null); setFileName(''); setFile(null);
        setResult(null); setRejection(null); setApiError(null);
        setProgress(0); setAnalyzing(false);
    };

    const InfraIcon = result ? (infraIcons[result.infraType] || Brain) : Brain;

    // ─── Ready to Verify ───────────────────────────────────────────────────────
    return (
        <div className="space-y-6">
            <PageHeader title="AI Analysis" subtitle="Computer vision–powered infrastructure damage detection" />


            {/* ── LEFT: Upload + API error ───────────────────────────── */}
            <div className="space-y-4">

                {/* API Error banner */}
                <AnimatePresence>
                    {apiError && (() => {
                        const isInvalidKey = apiError === 'INVALID_API_KEY';
                        const isNoKey = apiError === 'NO_API_KEY';
                        const isRateLimit = apiError.startsWith('RATE_LIMIT');
                        const isDailyQuota = apiError.startsWith('DAILY_QUOTA');
                        const isModelError = apiError.startsWith('MODEL_NOT_FOUND');
                        const isParseError = apiError === 'PARSE_ERROR';
                        const rawDetail = apiError.includes(': ') ? apiError.split(': ').slice(1).join(': ') : '';

                        const title = isNoKey ? 'No API key configured'
                            : isInvalidKey ? 'Invalid API key'
                                : isRateLimit ? '⏱ Per-minute rate limit hit — wait 60 seconds then retry'
                                    : isDailyQuota ? '🚫 Daily quota exhausted — resets at midnight (IST)'
                                        : isModelError ? 'Model not available — retrying model selection…'
                                            : isParseError ? 'Unexpected AI response — please retry'
                                                : `API error: ${apiError.split(':')[0]}`;

                        const hint = isNoKey || isInvalidKey
                            ? null
                            : isDailyQuota
                                ? 'Your Gemini free-tier allows 1,500 analyses/day. The quota resets at midnight. You can get a paid key to remove this limit, or wait until tomorrow.'
                                : isRateLimit
                                    ? 'Free tier allows 15 requests/minute. Wait 60 seconds (the timer above in your browser), then click Analyse again.'
                                    : isModelError
                                        ? 'The cached model was removed from Gemini. Click Analyse again — the app will auto-discover a new working model.'
                                        : rawDetail || null;

                        return (
                            <motion.div
                                initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl space-y-2"
                            >
                                <div className="flex gap-3 items-start">
                                    <ShieldAlert size={18} className="text-red-400 shrink-0 mt-0.5" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-red-400">{title}</p>
                                        {hint && <p className="text-xs text-gray-400 mt-1 leading-relaxed">{hint}</p>}
                                        {(isNoKey || isInvalidKey) && (
                                            <button
                                                onClick={() => { setHasKey(false); setApiError(null); }}
                                                className="mt-1.5 text-xs text-indigo-400 hover:underline"
                                            >
                                                Update API key →
                                            </button>
                                        )}
                                    </div>
                                    <button onClick={() => setApiError(null)} className="text-gray-500 hover:text-white shrink-0"><X size={15} /></button>
                                </div>
                                {rawDetail && !isDailyQuota && !isRateLimit && !isModelError && (
                                    <div className="ml-9 p-2 bg-black/20 rounded text-xs text-gray-500 font-mono break-all">{rawDetail}</div>
                                )}
                            </motion.div>
                        );
                    })()}
                </AnimatePresence>


                {/* Rejection banner */}
                <AnimatePresence>
                    {rejection && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                            className="p-5 bg-red-500/8 border border-red-500/25 rounded-2xl space-y-3"
                        >
                            <div className="flex items-start gap-3">
                                <div className="p-2 bg-red-500/15 rounded-xl shrink-0">
                                    <ShieldAlert size={20} className="text-red-400" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-bold text-red-400">{rejection.reason}</p>
                                    <p className="text-sm text-gray-400 mt-1 leading-relaxed">{rejection.detail}</p>
                                </div>
                                <button onClick={() => setRejection(null)} className="text-gray-500 hover:text-white shrink-0 p-1"><X size={14} /></button>
                            </div>
                            {rejection.isContent && rejection.detected && (
                                <div className="flex gap-2 p-3 bg-white/5 rounded-xl">
                                    <Eye size={13} className="text-gray-400 mt-0.5 shrink-0" />
                                    <p className="text-xs text-gray-500">
                                        <strong className="text-gray-300">What Gemini detected: </strong>
                                        {rejection.detected}
                                    </p>
                                </div>
                            )}
                            {rejection.isContent && (
                                <p className="text-xs text-gray-500 px-1">
                                    Please upload a photo of a road, water system, building, bridge, or other civil infrastructure asset.
                                </p>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Drop zone / Image preview */}
                {!image ? (
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer
                                ${dragOver ? 'border-indigo-500 bg-indigo-500/5' : 'border-gray-300 dark:border-gray-600 hover:border-indigo-400'}`}
                        onClick={() => inputRef.current?.click()}
                        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
                    >
                        <input
                            ref={inputRef} type="file" accept={ALLOWED_TYPES.join(',')} className="hidden"
                            onChange={e => handleFile(e.target.files[0])}
                        />
                        <div className="flex flex-col items-center gap-5">
                            <div className="p-5 bg-indigo-500/10 rounded-2xl">
                                <Camera size={44} className="text-indigo-400" />
                            </div>
                            <div>
                                <p className="text-lg font-semibold text-gray-900 dark:text-white">Upload Infrastructure Image</p>
                                <p className="text-sm text-gray-500 mt-1">Gemini AI will read what's in the image and generate a full infrastructure report</p>
                                <p className="text-xs text-gray-400 mt-2">JPG · PNG · WEBP · GIF &nbsp;|&nbsp; Max 10 MB</p>
                            </div>

                            <div className="flex gap-2 flex-wrap justify-center">
                                {[
                                    { label: 'Roads & Pavements', color: 'text-red-400 bg-red-500/10' },
                                    { label: 'Water Systems', color: 'text-cyan-400 bg-cyan-500/10' },
                                    { label: 'Buildings', color: 'text-purple-400 bg-purple-500/10' },
                                    { label: 'Bridges', color: 'text-amber-400 bg-amber-500/10' },
                                ].map(({ label, color }) => (
                                    <span key={label} className={`px-3 py-1 rounded-full text-xs font-medium ${color}`}>{label}</span>
                                ))}
                            </div>

                            <button className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-xl transition-colors flex items-center gap-2">
                                <Upload size={16} /> Choose File
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="relative rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700/50 shadow-lg"
                    >
                        <img src={image} alt="Uploaded" className="w-full object-cover max-h-80" />
                        <button
                            onClick={reset}
                            className="absolute top-3 right-3 p-2 bg-black/60 hover:bg-black/80 text-white rounded-lg backdrop-blur-sm transition-colors"
                        >
                            <X size={16} />
                        </button>
                        {result && (
                            <div className={`absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-xl backdrop-blur-sm text-xs font-semibold border bg-black/40 ${conditionConfig[result.overallCondition] || conditionConfig.Fair}`}>
                                <InfraIcon size={12} /> {result.infraLabel}
                            </div>
                        )}
                    </motion.div>
                )}

                {/* File name bar */}
                {image && (
                    <div className="flex items-center gap-3 px-4 py-2.5 bg-white/5 rounded-xl border border-white/10 text-xs text-gray-400">
                        <Camera size={13} className="text-gray-500 shrink-0" />
                        <span className="truncate flex-1">{fileName}</span>
                        <span className="text-gray-600">Powered by Gemini 1.5 Flash</span>
                    </div>
                )}

                {/* Analyse button */}
                {image && !analyzing && !result && !rejection?.isContent && (
                    <motion.button
                        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                        onClick={runAnalysis}
                        className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 text-white font-semibold rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-indigo-500/25 transition-all hover:scale-[1.01]"
                    >
                        <Brain size={20} /> Analyse with Gemini Vision AI
                    </motion.button>
                )}

                {/* Rate-limit countdown panel */}
                <AnimatePresence>
                    {countdown > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                            className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center gap-4"
                        >
                            {/* Circular countdown */}
                            <div className="relative shrink-0 w-14 h-14">
                                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-700" />
                                    <circle
                                        cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeWidth="2.5"
                                        strokeDasharray={`${(countdown / 62) * 100} 100`}
                                        className="text-amber-400 transition-all duration-1000"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-amber-400">{countdown}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-amber-400">Rate limit hit — auto-retrying…</p>
                                <p className="text-xs text-gray-400 mt-0.5">Gemini free tier: 15 requests/min. Analysis will restart automatically.</p>
                                <button
                                    onClick={runAnalysis}
                                    className="mt-2 text-xs text-indigo-400 hover:underline"
                                >Retry now →</button>
                            </div>
                            <button onClick={cancelCountdown} className="text-gray-600 hover:text-gray-400 shrink-0"><X size={14} /></button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Reset after content rejection */}
                {rejection?.isContent && (
                    <button
                        onClick={reset}
                        className="w-full py-3 flex items-center justify-center gap-2 rounded-xl border border-gray-700 text-sm font-medium text-gray-400 hover:bg-white/5 transition-colors"
                    >
                        <RefreshCw size={14} /> Upload Different Image
                    </button>
                )}

                {/* Re-analyse button */}
                {result && (
                    <button
                        onClick={reset}
                        className="w-full py-3 flex items-center justify-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-400 hover:bg-white/5 transition-colors"
                    >
                        <RefreshCw size={14} /> Analyse New Image
                    </button>
                )}

                <button
                    onClick={reset}
                    className="w-full py-2 text-xs text-gray-600 hover:text-gray-400 flex items-center justify-center gap-1.5 transition-colors"
                >
                    <RefreshCw size={11} /> Scan New Image
                </button>

                {/* Progress panel */}
                {/* Pixel Scanner Overlay */}
                <AnimatePresence>
                    {analyzing && image && !result && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                            className="space-y-3"
                        >
                            <PixelScanner image={image} />
                            <div className="p-3 bg-gray-900/50 backdrop-blur border border-emerald-500/20 rounded-xl flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Loader2 size={16} className="text-emerald-400 animate-spin" />
                                    <span className="text-xs font-mono text-emerald-400">
                                        {progress < 30 ? 'READING PIXEL DATA...' :
                                            progress < 60 ? 'DETECTING INFRASTRUCTURE...' :
                                                progress < 90 ? 'ANALYZING STRUCTURAL INTEGRITY...' : 'FINALIZING REPORT...'}
                                    </span>
                                </div>
                                <span className="text-xs font-bold text-white">{Math.round(progress)}%</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* ── RIGHT: Results Panel ──────────────────────────────── */}
            <div className="space-y-5">

                {!result && !analyzing && (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="p-6 bg-gray-100 dark:bg-gray-800/50 rounded-2xl mb-4">
                            <Eye size={40} className="text-gray-400" />
                        </div>
                        <p className="font-medium text-gray-500 dark:text-gray-400">Upload an image to begin</p>
                        <p className="text-sm text-gray-400 mt-1">Gemini AI will read and analyse the image content</p>
                    </div>
                )}

                {analyzing && (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="relative p-6 mb-5">
                            <div className="absolute inset-0 rounded-full bg-indigo-500/10 animate-ping" />
                            <Brain size={48} className="text-indigo-400 relative" />
                        </div>
                        <p className="font-bold text-white text-lg">Gemini is reading your image…</p>
                        <p className="text-sm text-gray-400 mt-1">Identifying infrastructure type, condition, and damage</p>
                    </div>
                )}

                <AnimatePresence>
                    {result && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">

                            {/* Infrastructure overview card */}
                            <motion.div
                                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                                className="bg-white dark:bg-gray-900/60 rounded-2xl border border-gray-200 dark:border-gray-700/50 overflow-hidden"
                            >
                                <div className="h-1 w-full bg-gradient-to-r from-indigo-500 to-cyan-500" />
                                <div className="p-5 space-y-3">
                                    <div className="flex items-start justify-between gap-3 flex-wrap">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2.5 bg-indigo-500/10 rounded-xl">
                                                <InfraIcon size={22} className="text-indigo-400" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900 dark:text-white">{result.infraLabel}</h3>
                                                <p className="text-xs text-gray-500 capitalize">{result.infraType} infrastructure</p>
                                            </div>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${conditionConfig[result.overallCondition] || conditionConfig.Fair}`}>
                                            {result.overallCondition} Condition
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{result.infraDescription}</p>
                                    <div className="p-3 bg-indigo-500/5 border border-indigo-500/20 rounded-xl">
                                        <p className="text-xs text-gray-500 leading-relaxed">
                                            <strong className="text-indigo-400">AI Summary: </strong>
                                            {result.overallSummary}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <CheckCircle size={12} className="text-emerald-400" />
                                            Analysis complete
                                        </span>
                                        <span>·</span>
                                        <span>{result.issues?.length || 0} issue{result.issues?.length !== 1 ? 's' : ''} detected</span>
                                        <span>·</span>
                                        <span>Powered by Gemini 1.5 Flash</span>
                                    </div>
                                </div>
                            </motion.div>

                            {/* No issues found */}
                            {(!result.issues || result.issues.length === 0) && (
                                <motion.div
                                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                    className="flex gap-3 p-5 bg-emerald-500/8 border border-emerald-500/20 rounded-2xl"
                                >
                                    <CheckCircle size={20} className="text-emerald-400 shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-semibold text-emerald-400">No damage detected</p>
                                        <p className="text-sm text-gray-400 mt-1">This infrastructure appears to be in good condition based on the visible evidence. Continue routine monitoring as per maintenance schedule.</p>
                                    </div>
                                </motion.div>
                            )}

                            {/* Per-issue result cards */}
                            {result.issues?.map((issue, i) => {
                                const sev = severityConfig[issue.severity] || severityConfig.Medium;
                                return (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.12, type: 'spring', stiffness: 180 }}
                                        className="bg-white dark:bg-gray-900/60 rounded-2xl border border-gray-200 dark:border-gray-700/50 overflow-hidden"
                                    >
                                        {/* Colour stripe matching severity */}
                                        <div className={`h-1 w-full ${sev.bar}`} />

                                        <div className="p-5 space-y-4">
                                            {/* Header */}
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <h4 className="font-bold text-gray-900 dark:text-white">{issue.damageType}</h4>
                                                    <p className="text-xs text-gray-500 mt-0.5">
                                                        Detection #{i + 1} &nbsp;·&nbsp; Location: {issue.location}
                                                    </p>
                                                </div>
                                                <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold border ${sev.bg} ${sev.color}`}>
                                                    {issue.severity}
                                                </span>
                                            </div>

                                            {/* Metrics */}
                                            <div className="grid grid-cols-2 gap-3">
                                                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                                                    <div className="text-xs text-gray-500 mb-1.5">Confidence</div>
                                                    <div className="text-xl font-bold text-indigo-400">{issue.confidence}%</div>
                                                    <div className="mt-2 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${issue.confidence}%` }}
                                                            transition={{ delay: 0.4 + i * 0.12, duration: 0.9, ease: 'easeOut' }}
                                                            className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                                                    <div className="text-xs text-gray-500 mb-1.5">Risk Score</div>
                                                    <div className={`text-xl font-bold ${issue.riskScore >= 80 ? 'text-red-400' : issue.riskScore >= 60 ? 'text-amber-400' : 'text-emerald-400'}`}>
                                                        {issue.riskScore}<span className="text-sm text-gray-500 font-normal">/100</span>
                                                    </div>
                                                    <div className="mt-2 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${issue.riskScore}%` }}
                                                            transition={{ delay: 0.5 + i * 0.12, duration: 0.9, ease: 'easeOut' }}
                                                            className={`h-full ${sev.bar} rounded-full`}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* AI Description */}
                                            <div className="flex gap-2.5 p-3 bg-indigo-500/5 border border-indigo-500/20 rounded-xl">
                                                <Info size={13} className="text-indigo-400 shrink-0 mt-0.5" />
                                                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">{issue.description}</p>
                                            </div>

                                            {/* Risk Factors */}
                                            {issue.riskFactors?.length > 0 && (
                                                <Collapsible
                                                    title="Risk Factors"
                                                    icon={AlertTriangle}
                                                    iconColor="text-orange-400"
                                                    defaultOpen={i === 0}
                                                >
                                                    <ul className="space-y-2">
                                                        {issue.riskFactors.map((rf, j) => (
                                                            <li key={j} className="flex items-start gap-2 text-xs text-gray-500 dark:text-gray-400">
                                                                <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${sev.dot} shrink-0`} />
                                                                {rf}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </Collapsible>
                                            )}

                                            {/* Fix Approach */}
                                            {issue.fixApproach && (
                                                <Collapsible
                                                    title="Recommended Fix Approach"
                                                    icon={Wrench}
                                                    iconColor="text-emerald-400"
                                                    defaultOpen={i === 0}
                                                >
                                                    {/* Meta */}
                                                    <div className="grid grid-cols-3 gap-2 mb-4">
                                                        {[
                                                            { Icon: ShieldAlert, label: 'Urgency', value: issue.fixApproach.urgency, color: 'text-red-400 bg-red-500/5 border-red-500/15' },
                                                            { Icon: DollarSign, label: 'Est. Cost', value: issue.fixApproach.estimatedCost, color: 'text-emerald-400 bg-emerald-500/5 border-emerald-500/15' },
                                                            { Icon: Clock, label: 'Timeline', value: issue.fixApproach.timeline, color: 'text-cyan-400 bg-cyan-500/5 border-cyan-500/15' },
                                                        ].map(({ Icon, label, value, color }) => (
                                                            <div key={label} className={`flex flex-col items-center text-center p-2 rounded-xl border ${color}`}>
                                                                <Icon size={12} className="mb-1" />
                                                                <div className="text-[10px] text-gray-500 mb-0.5">{label}</div>
                                                                <div className="text-xs font-semibold leading-tight">{value}</div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    {/* Steps */}
                                                    <ol className="space-y-2">
                                                        {issue.fixApproach.steps?.map((step, j) => (
                                                            <li key={j} className="flex items-start gap-2.5 text-xs text-gray-500 dark:text-gray-400">
                                                                <span className="shrink-0 w-5 h-5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-[10px]">
                                                                    {j + 1}
                                                                </span>
                                                                {step}
                                                            </li>
                                                        ))}
                                                    </ol>
                                                </Collapsible>
                                            )}
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
