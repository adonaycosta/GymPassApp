import type { FastifyInstance } from "fastify";
import { verifyJWT } from "@/http/middlewares/verify-jwt-.js";
import { VerifyUserRole } from "@/http/middlewares/verify-user-role.js";
import { create } from "./create.js";
import { history } from "./history.js";
import { metrics } from "./metrics.js";
import { validate } from "./validate.js";

export async function checkInsRoutes(app: FastifyInstance) {
  app.addHook("onRequest", verifyJWT);

  app.post("/gyms/:gymId/check-ins", create);

  app.patch("/check-ins/:checkInId/validate", { onRequest: [VerifyUserRole("ADMIN")] }, validate);

  app.get("/check-ins/history", history);
  app.get("/check-ins/metrics", metrics);
}
