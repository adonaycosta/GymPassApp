import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryCheckInsRepository } from "@/repositories/in-memory/in-memory-check-in-repository.js";
import { GetUserMetricsUseCase } from "./get-user-metrics.js";

let checkInsRepository: InMemoryCheckInsRepository;
let sut: GetUserMetricsUseCase;

describe("Get User Metrics In Use Case", () => {
  beforeEach(async () => {
    checkInsRepository = new InMemoryCheckInsRepository();
    sut = new GetUserMetricsUseCase(checkInsRepository);
  });

  it("Should be able to get check-in count from metrics", async () => {
    await checkInsRepository.create({
      gym_id: "gym-id-01",
      user_id: "user-id-01",
    });

    await checkInsRepository.create({
      gym_id: "gym-id-02",
      user_id: "user-id-01",
    });

    const { checkInsCount } = await sut.execute({
      userId: "user-id-01",
    });

    expect(checkInsCount).toEqual(2);
  });
});
