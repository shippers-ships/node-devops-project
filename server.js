const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Namaste! Sunandan Ghimire here. Welcome to my server! Feel free to explore the API at /api endpoint. Have a great day! 😊');
});

app.get('/api', (req, res) => {
  res.json({ message: 'API is working!', status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});