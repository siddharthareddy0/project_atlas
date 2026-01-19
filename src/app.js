const express = require('express');
const app = express();

app.get('/health', (req, res) => {
  res.send('Application is running fine');
});

app.listen(3000, () => {
  console.log('Server started on port 3000');
});

module.exports = app;
