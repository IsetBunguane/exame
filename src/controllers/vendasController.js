import Venda from "../models/Venda.js";
import { validationResult } from "express-validator";

// Criar nova venda
export const criarVenda = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const novaVenda = new Venda({ ...req.body, userId: req.user.id });
    await novaVenda.save();
    res.status(201).json(novaVenda);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Listar vendas do usuário
export const listarVendas = async (req, res) => {
  try {
    const vendas = await Venda.find({ userId: req.user.id });
    res.json(vendas);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Obter venda por ID
export const obterVenda = async (req, res) => {
  try {
    const venda = await Venda.findOne({ _id: req.params.id, userId: req.user.id });
    if (!venda) return res.status(404).json({ message: "Venda não encontrada" });
    res.json(venda);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Deletar venda por ID
export const deletarVenda = async (req, res) => {
  try {
    const venda = await Venda.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!venda) return res.status(404).json({ message: "Venda não encontrada" });
    res.json({ message: "Venda deletada com sucesso" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
