require("dotenv").config();

const { PrismaClient } = require("@prisma/client");

console.log("DATABASE_URL =", process.env.DATABASE_URL);

const prisma = new PrismaClient();

console.log("Prisma client created successfully");

module.exports = prisma;