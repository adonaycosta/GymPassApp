import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryGymsRepository } from "@/repositories/in-memory/in-memory-gyms-repository.js";
import { FetchNearbyGymsUseCase } from "./fetch-nearby-gyms.js";

let gymsRepository: InMemoryGymsRepository;
let sut: FetchNearbyGymsUseCase;

describe("Fetch Nearby Gyms Use Case", () => {
  beforeEach(async () => {
    gymsRepository = new InMemoryGymsRepository();
    sut = new FetchNearbyGymsUseCase(gymsRepository);
  });

  it("Should be able to fetch nearby gyms", async () => {
    await gymsRepository.create({
      name: "Near Gym",
      description: null,
      phone: null,
      latitude: -23.456951,
      longitude: -46.2531006,
    });

    await gymsRepository.create({
      name: "Far Gym",
      description: null,
      phone: null,
      latitude: -23.2967455,
      longitude: -46.251391,
    });

    const { gyms } = await sut.execute({
      userLatitude: -23.4865247,
      userLongitude: -46.2714377,
    });

    expect(gyms).toHaveLength(1);
    expect(gyms).toEqual([expect.objectContaining({ name: "Near Gym" })]);
  });
});
