const request = require('supertest');
const express = require('express');

function createApp() {
  const app = express();
  app.get('/hello', (req, res) => res.send('Kitchen API is alive!'));
  return app;
}

describe('API', () => {
  it('GET /hello', async () => {
    const app = createApp();
    const res = await request(app).get('/hello');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Kitchen API is alive');
  });
});
