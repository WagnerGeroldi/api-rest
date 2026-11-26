const express = require("express");
const cors = require("cors");

const db = require("./database/database");
const routes = require("./routes/routes");

const app = express();

//conectar ao banco de dados
db.connect();

//habilita cors
app.use(cors());

//habilita server para receber dados no formato json
app.use(express.json());

//rotas
app.use("/api", routes);

// Exporta o app para a Vercel
module.exports = app;

// server execute
if (process.env.NODE_ENV !== "production") {
  const port = process.env.PORT || 8081;
  app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));
}