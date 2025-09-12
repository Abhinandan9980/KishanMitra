const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to inject environment variables into HTML files
app.use((req, res, next) => {
    res.injectEnv = (filePath) => {
        const fileContent = require('fs').readFileSync(filePath, 'utf-8');
        return fileContent
            .replace('{{GROQ_API_KEY}}', process.env.GROQ_API_KEY)
            .replace('{{LOCATIONIQ_API_KEY}}', process.env.LOCATIONIQ_API_KEY);
    };
    next();
});

// Serve static files
app.get('/', (req, res) => {
    res.send(res.injectEnv(path.join(__dirname, 'index.html')));
});

app.get('/results.html', (req, res) => {
    res.send(res.injectEnv(path.join(__dirname, 'results.html')));
});

app.use(express.static(__dirname));

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
