/**
 * aiVision.js — Frontend service for InfraPulse AI Analysis
 * Now points to local backend proxy to hide API keys.
 * Endpoint: http://localhost:3001/api/analyze
 */

// No more client-side API keys!
export function getApiKey() { return 'backend-proxy-mode'; }
export function saveApiKey(key) { /* no-op */ }
export function clearApiKey() { /* no-op */ }

function toBase64(file) {
    return new Promise((res, rej) => {
        const r = new FileReader();
        r.onload = () => res(r.result.split(',')[1]);
        r.onerror = rej;
        r.readAsDataURL(file);
    });
}

export async function analyzeImage(file) {
    const b64 = await toBase64(file);
    const mime = file.type || 'image/jpeg';

    // Call Local Backend Proxy
    const resp = await fetch('http://localhost:3001/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            image: b64,
            mimeType: mime
        }),
    });

    if (!resp.ok) {
        let msg = `HTTP ${resp.status}`;
        try { const e = await resp.json(); msg = e?.error || e?.message || msg; } catch { }

        if (resp.status === 401) throw new Error('BACKEND_KEY_MISSING');
        if (resp.status === 500) throw new Error('AI_SERVICE_ERROR: ' + msg);
        throw new Error(msg);
    }

    const data = await resp.json();
    return data;
}
