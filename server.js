const http = require('node:http');
const os = require('node:os');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    version: 'v1.0',
    containerId: os.hostname(),
    time: new Date().toISOString()
  }));
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`Server running on ${PORT}`));
}

module.exports = server;
