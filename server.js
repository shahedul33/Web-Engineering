const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5000;
const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    // Remove query string
    let urlPath = req.url.split('?')[0];
    
    // Serve index.html for root
    if (urlPath === '/') {
        urlPath = '/index.html';
    }
    
    // Build file path
    let filePath = path.join(__dirname, urlPath);
    
    // Get file extension
    const ext = path.extname(filePath).toLowerCase();
    const mimeType = MIME_TYPES[ext] || 'text/plain; charset=utf-8';
    
    // Read and serve file
    fs.readFile(filePath, (err, data) => {
        if (err) {
            // File not found - serve 404
            res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>404 - Page Not Found</title>
                    <style>
                        body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
                        h1 { color: #b43300; }
                        a { color: #b43300; text-decoration: none; }
                    </style>
                </head>
                <body>
                    <h1>404 - Page Not Found</h1>
                    <p>The page you are looking for does not exist.</p>
                    <a href="/">← Go to Home</a>
                </body>
                </html>
            `);
        } else {
            // Serve file
            res.writeHead(200, { 'Content-Type': mimeType });
            res.end(data);
        }
    });
});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`
╔════════════════════════════════════════════════════════╗
║         Ikra Digital Library Server Started            ║
╠════════════════════════════════════════════════════════╣
║                                                        ║
║  Server is running at: http://localhost:${PORT}        ║
║                                                        ║
║  Access the application in your browser:              ║
║  👉 http://localhost:${PORT}                           ║
║                                                        ║
║  Press Ctrl+C to stop the server                      ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
    `);
});

// Handle server errors
server.on('error', (err) => {
    console.error('Server error:', err);
});
