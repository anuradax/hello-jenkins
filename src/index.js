const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'CI/CD with Jenkins & Docker works!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
