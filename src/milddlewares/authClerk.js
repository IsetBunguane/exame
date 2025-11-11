// src/middlewares/authClerk.js

import { jwtVerify } from "@clerk/clerk-sdk-node";

export default async function authClerk(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Token não fornecido" });
    }

    const token = authHeader.split(" ")[1];

    const { payload } = await jwtVerify(token, process.env.CLERK_SECRET_KEY);

    // Adiciona userId ao request
    req.userId = payload.sub;

    next();
  } catch (error) {
    console.error(error);
    return res.status(401).json({ message: "Token inválido" });
  }
}

