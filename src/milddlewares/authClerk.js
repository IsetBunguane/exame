import { verifyJwt } from "@clerk/clerk-sdk-node";

const authClerk = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "Token ausente" });

    const token = authHeader.split(" ")[1];
    const payload = verifyJwt(token, process.env.CLERK_SECRET_KEY);

    req.user = { id: payload.sub }; // ID do usuário Clerk
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token inválido" });
  }
};

export default authClerk;
