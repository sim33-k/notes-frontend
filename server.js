const http = require('http');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const PORT = process.env.PORT || 6000;
const API_URL = process.env.API_URL || 'http://localhost:3000';

const server = http.createServer((req, res) => {
    if (req.url === '/' || req.url === '/index.html') {
        fs.readFile(path.join(__dirname, 'index.html'), 'utf8', (err, html) => {
            if (err) {
                res.writeHead(500);
                res.end('Error loading page');
                return;
            }
            
            // Inject API_URL into the HTML
            const injectedHtml = html.replace('__API_URL__', API_URL);
            
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(injectedHtml);
        });
    } else {
        res.writeHead(404);
        res.end('Not found');
    }
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Frontend server running on port ${PORT}`);
    console.log(`Backend API URL: ${API_URL}`);
});
