const http = require('http');
const fs = require('fs');
const url = require('url');
const path = require('path');

const data = fs.readFileSync('./data.json', 'utf-8');
const plushies = JSON.parse(data);

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    if (pathname === '/' || pathname === '/index.html') {
        const filePath = path.join(__dirname, 'public', 'index.html');
        const content = fs.readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(content);
    }

    else if (pathname === '/product.html') {
        const filePath = path.join(__dirname, 'public', 'product.html');
        const content = fs.readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(content);
    }

    else if (pathname === '/style.css') {
        const filePath = path.join(__dirname, 'public', 'style.css');
        const content = fs.readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': 'text/css' });
        res.end(content);
    }

    else if (pathname === '/script.js') {
        const filePath = path.join(__dirname, 'public', 'script.js');
        const content = fs.readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': 'application/javascript' });
        res.end(content);
    }

    else if (pathname.startsWith('/images')) {
        const filePath = path.join(__dirname, 'public', pathname);
        const content = fs.readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': 'image/jpeg' });
        res.end(content);
    }

    else if (pathname === '/api/plushies') {
        if (parsedUrl.query.id) {
            const plushie = plushies.find(p => p.id == parsedUrl.query.id);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(plushie));
        } else {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(plushies));
        }
    }

    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Page Not Found');
    }
});

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});