// server.js

const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {

    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);

    // Home Route
    if (url === '/' && method === 'GET') {

        res.writeHead(200, { 'Content-Type': 'text/plain' });

        return res.end('Welcome to the Home Page');
    }

    // Contact Form Route
    if (url === '/contact' && method === 'GET') {

        res.writeHead(200, { 'Content-Type': 'text/html' });

        return res.end(`
            <h1>Contact Form</h1>

            <form method="POST" action="/contact">
                <input 
                    type="text" 
                    name="name" 
                    placeholder="Enter your name"
                />

                <button type="submit">
                    Submit
                </button>
            </form>
        `);
    }

    // Handle Form Submission
    if (url === '/contact' && method === 'POST') {

        let body = '';

        // Receive data chunks
        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        // Finished receiving data
        req.on('end', () => {

            console.log(body);

            // Parse form data
            const parsedData = new URLSearchParams(body);

            const name = parsedData.get('name');

            // Bonus validation
            if (!name || name.trim() === '') {

                res.writeHead(400, {
                    'Content-Type': 'text/plain'
                });

                return res.end('Name is required');
            }

            // Save to file
            fs.appendFile(
                'submissions.txt',
                `${name}\n`,
                (err) => {

                    if (err) {

                        res.writeHead(500, {
                            'Content-Type': 'text/plain'
                        });

                        return res.end('Error saving data');
                    }

                    // Success response
                    res.writeHead(200, {
                        'Content-Type': 'text/html'
                    });

                    return res.end(`
                        <h1>Submission Successful</h1>

                        <p>Hello, ${name}!</p>

                        <a href="/contact">
                            Submit another response
                        </a>
                    `);
                }
            );
        });

        return;
    }

    // 404 Route
    res.writeHead(404, {
        'Content-Type': 'text/plain'
    });

    res.end('404 Not Found');
});

// Start server
server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});