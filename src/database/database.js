const mongoose = require("mongoose"); //lib para se conectar ao mongoDB
require("dotenv").config()
const dns = require('node:dns')


// Usa DNS externo apenas no ambiente local (na Vercel o DNS já resolve o Atlas)
if (process.env.NODE_ENV !== "production") {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}


function connect() {

    mongoose.connect(
        process.env.MONGOURL
      );
      
      const db = mongoose.connection;
      
      db.once("open", () => {
        console.log("Conectado ao banco de dados MONGODB");
      });
      
      db.on("error", console.error.bind("Erro de conexão"));
}

module.exports = {
  connect
}