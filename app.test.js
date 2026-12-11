const test = require('node:test');
const assert = require('node:assert');
const server = require('./server');

test('GET / returns 200 and version v2.0', async () => {
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/`);
    const data = await res.json();
    assert.strictEqual(res.status, 200);
    assert.strictEqual(data.version, 'v2.0');
  } finally {
    server.close();
  }
});
