import mongoose from "mongoose";

const vendaSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descricao: { type: String, required: true },
  tipoImovel: { type: String, required: true }, // Ex: casa, apartamento, terreno
  preco: { type: Number, required: true },
  localizacao: { type: String, required: true },
  dataVenda: { type: Date, default: Date.now },
  userId: { type: String, required: true }, // ID do usuário autenticado
});

export default mongoose.model("Venda", vendaSchema);
