const express = require('express');
const promClient = require('prom-client');
const { MongoClient } = require('mongodb');

const app = express();
const port = process.env.PORT || 3000;
const mongoUrl = process.env.MONGO_URL || 'mongodb://mongo:27017/kitchen';

// Prometheus metrics
promClient.collectDefaultMetrics();
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', promClient.register.contentType);
  res.end(await promClient.register.metrics());
});

// Simple routes
app.get('/hello', (req, res) => res.send('Kitchen API is alive!'));
app.get('/healthz', (req, res) => res.json({ status: 'ok' }));

// DB demo route
let dbClient;
app.get('/items', async (req, res) => {
  try {
    dbClient = dbClient || await MongoClient.connect(mongoUrl, { useUnifiedTopology: true });
    const col = dbClient.db().collection('items');
    const count = await col.countDocuments();
    res.json({ count });
  } catch (e) {
    res.status(500).json({ error: 'DB error', detail: e.message });
  }
});

app.listen(port, () => console.log(`API running on port ${port}`));
