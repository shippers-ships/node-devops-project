const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hello Sunandan Ghimire from my DevOps project! 🚀');
});

app.get('/api', (req, res) => {
  res.json({ message: 'API is working!', status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});