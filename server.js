import "dotenv/config";
import express from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
    accelerateUrl: process.env.DATABASE_URL,
});

const app = express();

app.get("/health", (_, res) => {
    res.json({ status: "ok" });
});

app.get("/users", async (_, res) => {
    const users = await prisma.user.findMany();
    res.json(users);
});

app.listen(3001, () => {
    console.log("Prisma service running on 3001");
});
