import { hash } from "bcryptjs";
import type { FastifyInstance } from "fastify";
import request from "supertest";
import { prisma } from "@/lib/prisma.js";

export async function createAndAuthenticateUser(app: FastifyInstance, isAdmin = false) {
  const user = await prisma.user.create({
    data: {
      name: "John Doe",
      email: "johndoe@email.com",
      password_hash: await hash("1234567", 6),
      role: isAdmin ? "ADMIN" : "MEMBER",
    },
  });

  const authResponse = await request(app.server).post("/sessions").send({
    email: "johndoe@email.com",
    password: "1234567",
  });

  const { token } = authResponse.body;

  return {
    token,
  };
}
