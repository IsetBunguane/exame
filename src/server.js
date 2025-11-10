// src/server.js

import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import path from "path";
import { fileURLToPath } from "url";
import imoveisRoutes from "./routes/imoveisRoutes.js"; // ✅ apenas uma vez

// Configurar variáveis de ambiente
dotenv.config();

// Conectar ao MongoDB
await connectDB();

// Criar app Express
const app = express();
const PORT = process.env.PORT || 3000;

// Resolver __dirname em ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configurar EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Servir arquivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// Middleware para JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Dados da equipe
const team = [
  { name: "Carla Cossa", numero: "2023264" },
  { name: "Felix Conge", numero: "2023304" },
  { name: "Iset Bunguane", numero: "2023260" },
  { name: "Liton Tembe", numero: "2023254" },
];

// Rota inicial
app.get("/", (req, res) => {
  res.render("index", {
    projectName: "Gestão de Vendas Imobiliárias",
    description:
      "Aplicação para gerenciar imóveis, permitindo cadastrar, listar, consultar e excluir propriedades.",
    team,
  });
});

// ✅ Integrar rotas da API 
app.use("/api/imoveis", imoveisRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
