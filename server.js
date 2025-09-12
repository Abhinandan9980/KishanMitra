const express = require('express');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to inject environment variables into HTML files
app.use((req, res, next) => {
    res.injectEnv = (filePath) => {
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        return fileContent
            .replace(/{{GROQ_API_KEY}}/g, process.env.GROQ_API_KEY || '')
            .replace(/{{LOCATIONIQ_API_KEY}}/g, process.env.LOCATIONIQ_API_KEY || '');
    };
    next();
});

// Serve HTML files with environment variables injected
app.get('/', (req, res) => {
    res.send(res.injectEnv(path.join(__dirname, 'index.html')));
});

app.get('/results.html', (req, res) => {
    res.send(res.injectEnv(path.join(__dirname, 'results.html')));
});

// Serve other static files normally
app.use(express.static(__dirname, { 
    index: false,
    setHeaders: (res, path) => {
        if (path.endsWith('.html')) {
            res.setHeader('Content-Type', 'text/html');
        }
    }
}));

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Environment variables loaded: GROQ_API_KEY=${!!process.env.GROQ_API_KEY}, LOCATIONIQ_API_KEY=${!!process.env.LOCATIONIQ_API_KEY}`);
});
