import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "@/app.js";
import { createAndAuthenticateUser } from "@/utils/test/create-and-authenticate-user.js";

describe("Search Gyms (e2e)", () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it("Should be able to list nearby gyms", async () => {
    const { token } = await createAndAuthenticateUser(app, true);

    await request(app.server).post("/gyms").set("Authorization", `Bearer ${token}`).send({
      name: "Near Academy",
      description: "",
      phone: "1188887777",
      latitude: -23.456951,
      longitude: -46.2531006,
    });

    await request(app.server).post("/gyms").set("Authorization", `Bearer ${token}`).send({
      name: "Far Academy",
      description: "",
      phone: "1155665544",
      latitude: -23.2967455,
      longitude: -46.251391,
    });

    const response = await request(app.server)
      .get("/gyms/nearby")
      .query({
        latitude: -23.4865247,
        longitude: -46.2714377,
      })
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(response.statusCode).toEqual(200);
    expect(response.body.gyms).toHaveLength(1);
    expect(response.body.gyms).toEqual([expect.objectContaining({ name: "Near Academy" })]);
  });
});
