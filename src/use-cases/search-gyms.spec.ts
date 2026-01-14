import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryGymsRepository } from "@/repositories/in-memory/in-memory-gyms-repository.js";
import { SearchGymsUseCase } from "./search-gyms.js";

let gymsRepository: InMemoryGymsRepository;
let sut: SearchGymsUseCase;

describe("Search Gyms Use Case", () => {
  beforeEach(async () => {
    gymsRepository = new InMemoryGymsRepository();
    sut = new SearchGymsUseCase(gymsRepository);
  });

  it("Should be able to search for gyms", async () => {
    await gymsRepository.create({
      name: "Node Academy",
      description: null,
      phone: null,
      latitude: -23.4148416,
      longitude: -46.5025251,
    });

    await gymsRepository.create({
      name: "TypeScript Academy",
      description: null,
      phone: null,
      latitude: -23.4148416,
      longitude: -46.5025251,
    });

    const { gyms } = await sut.execute({
      query: "Node Academy",
      page: 1,
    });

    expect(gyms).toHaveLength(1);
    expect(gyms).toEqual([expect.objectContaining({ name: "Node Academy" })]);
  });

  it("Should be able to fetch paginated gyms search", async () => {
    for (let i = 1; i <= 22; i++) {
      await gymsRepository.create({
        name: `Node Academy ${i}`,
        description: null,
        phone: null,
        latitude: -23.4148416,
        longitude: -46.5025251,
      });
    }

    const { gyms } = await sut.execute({
      query: "Node Academy",
      page: 2,
    });

    expect(gyms).toHaveLength(2);
    expect(gyms).toEqual([
      expect.objectContaining({ name: "Node Academy 21" }),
      expect.objectContaining({ name: "Node Academy 22" }),
    ]);
  });
});
