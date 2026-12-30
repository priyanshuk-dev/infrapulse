
import dotenv from 'dotenv';
import fs from 'fs';
dotenv.config();

const API_KEY = process.env.GROQ_API_KEY;

fetch('https://api.groq.com/openai/v1/models', {
    headers: { 'Authorization': `Bearer ${API_KEY}` }
})
    .then(res => res.json())
    .then(data => {
        if (data.error) {
            fs.writeFileSync('groq_dump.txt', JSON.stringify(data.error, null, 2));
        } else {
            const ids = data.data.map(m => m.id).join('\n');
            fs.writeFileSync('groq_dump.txt', ids);
            console.log('Saved models to groq_dump.txt');
        }
    })
    .catch(err => console.error(err));
