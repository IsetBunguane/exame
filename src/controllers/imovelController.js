// src/controllers/imovelController.js

import Imovel from "../models/Imovel.js";
import { validationResult } from "express-validator";

export const criarImovel = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { titulo, descricao, preco, endereco } = req.body;

    const novoImovel = new Imovel({
      titulo,
      descricao,
      preco,
      endereco,
      userId: req.userId
    });

    const saved = await novoImovel.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro ao criar imóvel" });
  }
};

export const listarImoveis = async (req, res) => {
  try {
    const imoveis = await Imovel.find({ userId: req.userId });
    res.json(imoveis);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro ao listar imóveis" });
  }
};

export const obterImovel = async (req, res) => {
  try {
    const { id } = req.params;
    const imovel = await Imovel.findOne({ _id: id, userId: req.userId });
    if (!imovel) return res.status(404).json({ message: "Imóvel não encontrado" });
    res.json(imovel);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro ao consultar imóvel" });
  }
};

export const deletarImovel = async (req, res) => {
  try {
    const { id } = req.params;
    const imovel = await Imovel.findOneAndDelete({ _id: id, userId: req.userId });
    if (!imovel) return res.status(404).json({ message: "Imóvel não encontrado ou não pertence ao usuário" });
    res.json({ message: "Imóvel deletado com sucesso" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro ao deletar imóvel" });
  }
};
