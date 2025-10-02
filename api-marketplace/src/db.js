import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

prisma.$connect()
  .then(() => console.log("✅ Conectado ao banco de dados!"))
  .catch((error) => console.error("❌ Erro ao conectar:", error.message));

// Exporta como default para funcionar com 'import prisma from "./db.js"'
export default prisma;