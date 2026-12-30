
import dotenv from 'dotenv';
dotenv.config();

const API_KEY = process.env.GROQ_API_KEY;

if (!API_KEY || !API_KEY.startsWith('gsk_')) {
    console.error('Error: GROQ_API_KEY not found or invalid in .env');
    process.exit(1);
}

console.log('Fetching available models from Groq...');

fetch('https://api.groq.com/openai/v1/models', {
    headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
    }
})
    .then(res => res.json())
    .then(data => {
        if (data.error) {
            console.error('API Error:', data.error);
        } else {
            console.log('\nAvailable VISION Models:');
            const visionModels = data.data.filter(m => m.id.includes('vision'));
            if (visionModels.length === 0) {
                console.log('No models with "vision" in ID found. Listing all:');
                data.data.forEach(m => console.log(` - ${m.id}`));
            } else {
                visionModels.forEach(m => console.log(` - ${m.id}`));
            }
        }
    })
    .catch(err => console.error('Fetch Error:', err));
