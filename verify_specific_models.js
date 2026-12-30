
import dotenv from 'dotenv';
dotenv.config();

const API_KEY = process.env.GROQ_API_KEY;

console.log('Testing specific vision model IDs...');

const candidates = [
    'llama-3.2-11b-vision-preview',
    'llama-3.2-90b-vision-preview',
    'llama-3.2-11b-vision', // potential stable
    'llama-3.2-90b-vision', // potential stable
    'llama-3.2-11b-vision-instruct', // potential alias
    'llama-3.2-90b-vision-instruct' // potential alias
];

async function checkModel(modelId) {
    try {
        const res = await fetch('https://api.groq.com/openai/v1/models/' + modelId, {
            headers: { 'Authorization': `Bearer ${API_KEY}` }
        });
        if (res.ok) {
            console.log(`✅ FOUND: ${modelId}`);
        } else {
            console.log(`❌ Not found: ${modelId} (${res.status})`);
        }
    } catch (e) {
        console.log(`Error checking ${modelId}: ${e.message}`);
    }
}

async function run() {
    for (const m of candidates) {
        await checkModel(m);
    }
}

run();
