import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
// No node-fetch needed in Node 18+

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Enable CORS for frontend requests
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// ─── Debug Logging ───────────────────────────────────────────────────────────────
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    if (req.method === 'POST' && req.url === '/api/analyze') {
        const hasImage = !!req.body.image;
        const imageSize = req.body.image ? req.body.image.length : 0;
        console.log(`   > Payload: Image present? ${hasImage}, Size: ${(imageSize / 1024 / 1024).toFixed(2)} MB`);
    }
    next();
});

// ─── Environment ─────────────────────────────────────────────────────────────
// Accepts both Groq (gsk-...) and xAI (xai-...) keys
const API_KEY = process.env.GROQ_API_KEY || '';

const SYSTEM_PROMPT = `You are InfraPulse AI, an expert civil engineering assistant.
Analyze the image pixel-by-pixel for infrastructure details.
Return ONLY valid JSON. No markdown.

Format:
{
  "isInfrastructure": boolean,
  "infraType": "road|bridge|building|water|other",
  "infraLabel": "Title of the infrastructure",
  "infraDescription": "Detailed technical analysis of materials, construction type, and visible features.",
  "overallCondition": "Good|Fair|Poor|Critical",
  "overallSummary": "Executive summary of the structural health.",
  "issues": [
    {
      "damageType": "e.g. Pothole, Crack, Spalling",
      "severity": "Low|Medium|High|Critical",
      "location": "Coordinates or area description",
      "description": "Technical description of the defect.",
      "riskFactors": ["Risk 1", "Risk 2"],
      "fixApproach": {
        "urgency": "Immediate|High|Medium|Low",
        "estimatedCost": "Cost estimate range in INR (₹)",
        "timeline": "Repair timeline",
        "steps": ["Step 1", "Step 2"]
      }
    }
  ]
}`;

// ─── API Route ───────────────────────────────────────────────────────────────
app.post('/api/analyze', async (req, res) => {
    try {
        const { image, mimeType = 'image/jpeg' } = req.body;

        if (!image) {
            return res.status(400).json({ error: 'No image data provided' });
        }

        if (!API_KEY) {
            console.error('SERVER ERROR: API Key is MISSING in backend.');
            return res.status(500).json({ error: 'Server configuration error: API Key missing. Please check .env file.' });
        }

        // Auto-detect provider based on key prefix
        let apiUrl = 'https://api.groq.com/openai/v1/chat/completions';
        let model = 'meta-llama/llama-4-maverick-17b-128e-instruct';
        let providerName = 'Groq (Llama 3.2)';

        if (API_KEY.startsWith('xai-')) {
            apiUrl = 'https://api.x.ai/v1/chat/completions';
            model = 'grok-2-vision-1212';
            providerName = 'xAI (Grok Vision)';
        }

        console.log(`⚡ Analyzing image with ${providerName}...`);

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: model,
                messages: [
                    {
                        role: 'system',
                        content: SYSTEM_PROMPT
                    },
                    {
                        role: 'user',
                        content: [
                            { type: 'image_url', image_url: { url: `data:${mimeType};base64,${image}`, detail: 'high' } },
                            { type: 'text', text: 'Analyze this infrastructure image.' }
                        ]
                    }
                ],
                temperature: 0.1,
                max_tokens: 2048,
                stream: false
            })
        });

        if (!response.ok) {
            const err = await response.text();
            console.error(`${providerName} API Error:`, response.status, err);
            return res.status(response.status).json({ error: `AI Provider Error: ${response.statusText}`, details: err });
        }

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;

        if (!content) {
            return res.status(500).json({ error: 'Empty response from AI' });
        }

        // Parse JSON safely
        let jsonResult;
        try {
            const clean = content.replace(/```json|```/g, '').trim();
            jsonResult = JSON.parse(clean);
        } catch (e) {
            console.warn('⚠️ JSON Parse Warning: Direct parse failed. Attempting regex extraction.');
            const match = content.match(/\{[\s\S]*\}/);
            if (match) {
                try { jsonResult = JSON.parse(match[0]); } catch (e2) { }
            }
        }

        if (!jsonResult) {
            console.error('❌ Failed to parse AI response. Raw content:', content);
            return res.status(500).json({
                error: 'Failed to generate valid analysis report',
                details: 'AI returned unstructured text instead of JSON.',
                raw: content
            });
        }

        console.log('✅ Analysis complete.');
        res.json(jsonResult);

    } catch (error) {
        console.error('Server Exception:', error);
        res.status(500).json({ error: 'Internal Server Error', message: error.message });
    }
});

// ─── Email OTP Configuration ────────────────────────────────────────────────
import nodemailer from 'nodemailer';

// In-memory OTP store (for MVP)
const otpStore = new Map(); // email -> { otp, expiresAt }

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Generate 6-digit OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// ─── Auth Routes ─────────────────────────────────────────────────────────────

// 1. Send OTP
app.post('/api/auth/send-otp', async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ error: 'Email is required' });

        const otp = generateOTP();
        const expiresAt = Date.now() + 5 * 60 * 1000; // 5 mins expiry

        otpStore.set(email, { otp, expiresAt });

        // Email content
        const mailOptions = {
            from: `"InfraPulse Auth" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: 'Your InfraPulse Login OTP',
            text: `Your OTP for InfraPulse Login is: ${otp}. It expires in 5 minutes.`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
                    <h2 style="color: #4f46e5;">InfraPulse Login</h2>
                    <p>Your One-Time Password (OTP) is:</p>
                    <h1 style="font-size: 32px; letter-spacing: 5px; color: #333;">${otp}</h1>
                    <p>This code expires in 5 minutes.</p>
                    <p style="font-size: 12px; color: #666;">If you didn't request this, please ignore this email.</p>
                </div>
            `
        };

        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            await transporter.sendMail(mailOptions);
            console.log(`📧 OTP sent to ${email}`);
            res.json({ message: 'OTP sent successfully' });
        } else {
            console.warn('⚠️ EMAIL_USER/PASS not set. Logging OTP for dev mode.');
            console.log(`[DEV MODE] OTP for ${email}: ${otp}`);
            res.json({ message: 'OTP generated (Dev Mode: Check console)' });
        }

    } catch (error) {
        console.error('OTP Send Error:', error);
        res.status(500).json({ error: 'Failed to send OTP' });
    }
});

// 2. Verify OTP
app.post('/api/auth/verify-otp', async (req, res) => {
    try {
        const { email, otp } = req.body;
        if (!email || !otp) return res.status(400).json({ error: 'Email and OTP are required' });

        const record = otpStore.get(email);

        if (!record) {
            return res.status(400).json({ error: 'No OTP requested for this email' });
        }

        if (Date.now() > record.expiresAt) {
            otpStore.delete(email);
            return res.status(400).json({ error: 'OTP has expired. Please request a new one.' });
        }

        if (record.otp !== otp) {
            return res.status(400).json({ error: 'Invalid OTP' });
        }

        // OTP Valid
        otpStore.delete(email); // consume OTP
        res.json({ message: 'Login successful' });

    } catch (error) {
        console.error('OTP Verify Error:', error);
        res.status(500).json({ error: 'Verification failed' });
    }
});

app.listen(PORT, () => {
    console.log(`\n🚀 InfraPulse AI Backend running on http://localhost:${PORT}`);
    if (!API_KEY) {
        console.warn('⚠️  WARNING: GROQ_API_KEY is not set in .env');
    } else {
        const type = API_KEY.startsWith('xai-') ? 'xAI (Grok)' : 'Groq';
        console.log(`🔑 API Key Configured: ${type} ✅`);
    }
});
