import express from "express";
const router = express.Router();

// Dados fictícios de imóveis
const imoveis = [
  { id: 1, nome: "Casa no centro", preco: 120000 },
  { id: 2, nome: "Apartamento na praia", preco: 250000 },
];

// GET → listar todos os imóveis
router.get("/", (req, res) => {
  res.json(imoveis);
});

// POST → cadastrar um novo imóvel
router.post("/", (req, res) => {
  const novoImovel = req.body;
  imoveis.push({ id: imoveis.length + 1, ...novoImovel });
  res.status(201).json({ message: "Imóvel adicionado com sucesso!", imoveis });
});

export default router;
