import express from "express";
import { body } from "express-validator";
import authClerk from "../middlewares/authClerk.js";
import { criarVenda, listarVendas, obterVenda, deletarVenda } from "../controllers/vendasController.js";

const router = express.Router();

router.use(authClerk); // Todas as rotas protegidas

router.post(
  "/",
  [
    body("titulo").notEmpty(),
    body("descricao").notEmpty(),
    body("tipoImovel").notEmpty(),
    body("preco").isNumeric(),
    body("localizacao").notEmpty()
  ],
  criarVenda
);

router.get("/", listarVendas);
router.get("/:id", obterVenda);
router.delete("/:id", deletarVenda);

export default router;
