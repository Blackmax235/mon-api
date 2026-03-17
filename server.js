const express = require('express');
const app = express();

app.use(express.json());

app.get('/test', (req, res) => {
  res.json({ message: "API fonctionne !" });
});

app.post('/test', (req, res) => {
  const data = req.body;
  res.json({
    message: "Données reçues",
    data: data
  });
});

app.listen(3000, () => {
  console.log("Serveur lancé sur http://localhost:3000");
});