const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`
    <html>
    <head><title>Hello from SnapDeploy</title>
    <style>body{font-family:sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#0f172a;color:#e2e8f0;}
    .card{background:#1e293b;padding:2rem 3rem;border-radius:1rem;border:1px solid #334155;text-align:center;}
    h1{color:#86efac;margin:0 0 0.5rem;}p{color:#94a3b8;margin:0;}</style>
    </head>
    <body><div class="card"><h1>Hello from SnapDeploy!</h1><p>Node.js + Express is running successfully.</p></div></body>
    </html>`);
});

app.get('/api/hello', (req, res) => {
    res.json({ message: 'Hello from SnapDeploy!', status: 'ok', runtime: 'Node.js' });
});

app.get('/health', (req, res) => {
    res.json({ status: 'ok', app: 'node-express-starter' });
});

app.listen(3000, '0.0.0.0', () => console.log('Server running on port 3000'));
