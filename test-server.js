// Quick test to verify the server setup
const express = require('express');
const path = require('path');

const app = express();

app.use(express.static(path.join(__dirname, 'frontend')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend/index.html'));
});

app.get('/test', (req, res) => {
  res.json({ message: 'Server is working!' });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Test server running on http://localhost:${PORT}`);
  console.log('Try opening: http://localhost:3001');
  console.log('Try API test: http://localhost:3001/test');
});
