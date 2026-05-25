const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ message: 'Hello from CircleCI Docker Lab!', version: '1.0.0' });
});

app.get('/health', (req, res) => {
  res.status(500).json({ status: 'unhealthy' });  // BROKEN intentionally
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
