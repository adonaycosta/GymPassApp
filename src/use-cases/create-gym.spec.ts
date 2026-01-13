import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryGymsRepository } from "@/repositories/in-memory/in-memory-gyms-repository.js";
import { CreateGymUseCase } from "./create-gym.js";

let gymsRepository: InMemoryGymsRepository;
let sut: CreateGymUseCase;

describe("Create Gym Use Case", () => {
  beforeEach(() => {
    gymsRepository = new InMemoryGymsRepository();
    sut = new CreateGymUseCase(gymsRepository);
  });

  it("Should be able to create Gym", async () => {
    const { gym } = await sut.execute({
      name: "Node Academy",
      description: null,
      phone: null,
      latitude: -23.4148416,
      longitude: -46.5025251,
    });

    expect(gym.id).toEqual(expect.any(String));
    expect(gym.name).toBe("Node Academy");
  });
});
