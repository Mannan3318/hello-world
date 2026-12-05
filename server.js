const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        const html = fs.readFileSync(
            path.join(__dirname, 'index.html')
        );

        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(html);
    }
    else if (req.url === '/style.css') {
        const css = fs.readFileSync(
            path.join(__dirname, 'style.css')
        );

        res.writeHead(200, {'Content-Type': 'text/css'});
        res.end(css);
    }
    else {
        res.writeHead(404);
        res.end('Page not found');
    }
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});