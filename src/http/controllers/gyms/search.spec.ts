import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "@/app.js";
import { createAndAuthenticateUser } from "@/utils/test/create-and-authenticate-user.js";

describe("Search Gyms (e2e)", async () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it("Should be able to search a gym by name", async () => {
    const { token } = await createAndAuthenticateUser(app, true);

    await request(app.server).post("/gyms").set("Authorization", `Bearer ${token}`).send({
      name: "NodeJs Academy",
      description: "",
      phone: "1188887777",
      latitude: -23.4148416,
      longitude: -46.5025251,
    });

    await request(app.server).post("/gyms").set("Authorization", `Bearer ${token}`).send({
      name: "Typescript Academy",
      description: "",
      phone: "1155665544",
      latitude: -23.4148416,
      longitude: -46.5025251,
    });

    const response = await request(app.server)
      .get("/gyms/search")
      .query({
        query: "Node",
      })
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(response.statusCode).toEqual(200);
    expect(response.body.gyms).toHaveLength(1);
    expect(response.body.gyms).toEqual([expect.objectContaining({ name: "NodeJs Academy" })]);
  });
});
