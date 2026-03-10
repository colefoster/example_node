const http = require('http');
const port = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <h1>Hello from Node.js!</h1>
    <p>Running on port ${port}</p>
    <p>Environment: ${process.env.APP_ENV || 'development'}</p>
  `);
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
