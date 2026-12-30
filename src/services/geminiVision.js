/**
 * geminiVision.js — Google Gemini Vision AI service for InfraPulse
 *
 * Strategy:
 *   1. Check localStorage for a previously confirmed working model URL.
 *   2. If not cached, call the ListModels API (free, no quota cost) to
 *      discover which generateContent-capable vision model this key has access to.
 *   3. Cache the URL in localStorage — survives page refreshes.
 *   4. All subsequent calls go directly to the cached model (1 request each).
 *
 * API key priority:
 *   1. VITE_GEMINI_API_KEY  (Netlify environment variable at build time)
 *   2. localStorage 'infrapulse_gemini_key'  (in-app UI, local dev)
 */

const BASE = 'https://generativelanguage.googleapis.com';
const LS_KEY_APIKEY = 'infrapulse_gemini_key';
const LS_KEY_MODEL = 'infrapulse_gemini_model';

// Preferred vision-capable models in priority order
const PREFERRED_MODELS = [
    'gemini-2.0-flash',
    'gemini-2.0-flash-exp',
    'gemini-1.5-flash',
    'gemini-1.5-flash-8b',
    'gemini-1.5-flash-latest',
    'gemini-pro-vision',
];

// ── Analysis prompt ───────────────────────────────────────────────────────────
const SYSTEM_PROMPT = `
You are InfraPulse AI, an expert infrastructure damage detection system used by civic engineers.
Analyze the image provided and respond ONLY with a valid JSON object — no markdown, no code block, no extra text.

First, determine if this image contains infrastructure.
Infrastructure means: roads, pavements, highways, bridges, footpaths, water pipes, pumping stations,
reservoirs, drainage systems, buildings, structures, rooftops, facades, foundations, retaining walls,
tunnels, railway tracks, airport runways, dams, or any civil engineering asset.

If NOT infrastructure (e.g. screenshot, selfie, food, nature, animal, artwork, document, graph, UI/app, map, text):
{
  "isInfrastructure": false,
  "detectedContent": "one sentence of what the image actually shows",
  "rejectionReason": "professional explanation of why this cannot be analysed"
}

If IS infrastructure:
{
  "isInfrastructure": true,
  "infraType": "road" | "water" | "building" | "bridge" | "other",
  "infraLabel": "e.g. Urban Highway Surface",
  "infraDescription": "2-3 sentences describing exactly what is visible",
  "overallCondition": "Good" | "Fair" | "Poor" | "Critical",
  "overallSummary": "2-3 sentence executive summary of infrastructure health",
  "issues": [
    {
      "damageType": "specific damage name",
      "severity": "Critical" | "High" | "Medium" | "Low",
      "confidence": <0-100>,
      "riskScore": <0-100>,
      "location": "where in the image",
      "description": "2-3 sentence technical description",
      "riskFactors": ["risk 1", "risk 2", "risk 3"],
      "fixApproach": {
        "urgency": "Immediate (within 48 hours)" | "High (within 7 days)" | "Medium (within 30 days)" | "Low (routine schedule)",
        "estimatedCost": "e.g. Rs. 50,000 - 1,20,000",
        "timeline": "e.g. 3-5 days",
        "steps": ["step 1", "step 2", "step 3", "step 4", "step 5"]
      }
    }
  ]
}

If infrastructure is in good condition, return empty issues array.
Be specific. Do not hallucinate damage not visible. Lower confidence if uncertain.
`.trim();

// ── Utilities ─────────────────────────────────────────────────────────────────
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function parseGeminiText(raw) {
    const cleaned = raw.replace(/```json|```/g, '').trim();
    try {
        return JSON.parse(cleaned);
    } catch {
        const match = cleaned.match(/\{[\s\S]*\}/);
        if (match) return JSON.parse(match[0]);
        throw new Error('PARSE_ERROR');
    }
}

// ── API key management ────────────────────────────────────────────────────────
export function getApiKey() {
    return import.meta.env.VITE_GEMINI_API_KEY || localStorage.getItem(LS_KEY_APIKEY) || '';
}
export function saveApiKey(key) {
    localStorage.setItem(LS_KEY_APIKEY, key.trim());
    // Clear cached model when key changes
    localStorage.removeItem(LS_KEY_MODEL);
}
export function clearApiKey() {
    localStorage.removeItem(LS_KEY_APIKEY);
    localStorage.removeItem(LS_KEY_MODEL);
}

// ── Model discovery ─────────────────────────────────────────────────────────
/**
 * Calls the ListModels endpoint (GET, no quota cost) to find available models,
 * then picks the best one from our preference list and caches it in localStorage.
 */
async function discoverAndCacheModel(apiKey) {
    // Check localStorage first
    const cached = localStorage.getItem(LS_KEY_MODEL);
    if (cached) return cached;

    const res = await fetch(`${BASE}/v1beta/models?key=${apiKey}`);
    if (!res.ok) {
        if (res.status === 403 || res.status === 400) throw new Error('INVALID_API_KEY');
        throw new Error(`ListModels failed: HTTP ${res.status}`);
    }

    const data = await res.json();
    const available = (data.models || [])
        .filter(m => Array.isArray(m.supportedGenerationMethods) &&
            m.supportedGenerationMethods.includes('generateContent'))
        .map(m => m.name.replace('models/', '')); // e.g. "gemini-2.0-flash"

    if (available.length === 0) throw new Error('No vision models available for this API key.');

    // Pick the first preferred model that's available
    const chosen = PREFERRED_MODELS.find(p => available.some(a => a.startsWith(p)))
        || available[0];

    const url = `${BASE}/v1beta/models/${chosen}:generateContent`;
    localStorage.setItem(LS_KEY_MODEL, url);
    return url;
}

// ── Main analysis function ────────────────────────────────────────────────────
/**
 * @param   {File}    file
 * @returns {Promise<Object>}
 * @throws  {Error}   with a UI-friendly message
 */
export async function analyzeWithGemini(file) {
    const apiKey = getApiKey();
    if (!apiKey) throw new Error('NO_API_KEY');

    // Discover & cache model (1 GET, free) — instant if already cached
    const modelUrl = await discoverAndCacheModel(apiKey);

    const base64 = await fileToBase64(file);
    const body = JSON.stringify({
        contents: [{
            parts: [
                { text: SYSTEM_PROMPT },
                { inline_data: { mime_type: file.type || 'image/jpeg', data: base64 } },
            ],
        }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 2048 },
    });

    const response = await fetch(`${modelUrl}?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
    });

    if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        const geminiMsg = errJson?.error?.message || '';
        const geminiStatus = errJson?.error?.status || '';
        const httpStatus = response.status;

        if (httpStatus === 403 || geminiStatus === 'PERMISSION_DENIED')
            throw new Error('INVALID_API_KEY');

        if (httpStatus === 429 || geminiStatus === 'RESOURCE_EXHAUSTED') {
            // Distinguish per-minute vs daily quota
            if (geminiMsg.toLowerCase().includes('day') || geminiMsg.toLowerCase().includes('daily'))
                throw new Error('DAILY_QUOTA: ' + geminiMsg);
            throw new Error('RATE_LIMIT: ' + geminiMsg);
        }

        if ((httpStatus === 400 || httpStatus === 404) &&
            (geminiMsg.includes('not found') || geminiMsg.includes('not supported'))) {
            localStorage.removeItem(LS_KEY_MODEL); // clear bad cached model
            throw new Error('MODEL_NOT_FOUND: ' + geminiMsg);
        }

        if (httpStatus === 400 && geminiMsg.toLowerCase().includes('key'))
            throw new Error('INVALID_API_KEY');

        throw new Error(geminiMsg || `HTTP ${httpStatus}`);
    }

    const data = await response.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    return parseGeminiText(raw);
}
