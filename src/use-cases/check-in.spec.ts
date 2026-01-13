import { Decimal } from "@prisma/client/runtime/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { InMemoryCheckInsRepository } from "@/repositories/in-memory/in-memory-check-in-repository.js";
import { InMemoryGymsRepository } from "@/repositories/in-memory/in-memory-gyms-repository.js";
import { CheckInUseCase } from "./check-in.js";
import { MaxDistanceError } from "./errors/max-distance-error.js";
import { MaxNumberOfCheckInsError } from "./errors/max-number-of-check-ins-error.js";

let checkInsRepository: InMemoryCheckInsRepository;
let gymsRepository: InMemoryGymsRepository;
let sut: CheckInUseCase;

describe("Check In Use Case", () => {
  beforeEach(async () => {
    checkInsRepository = new InMemoryCheckInsRepository();
    gymsRepository = new InMemoryGymsRepository();
    sut = new CheckInUseCase(checkInsRepository, gymsRepository);

    await gymsRepository.create({
      id: "gym-id-01",
      name: "Node Academy",
      description: null,
      phone: null,
      latitude: -23.4148416,
      longitude: -46.5025251,
    });

    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("Should be able to check in", async () => {
    const { checkIn } = await sut.execute({
      gymId: "gym-id-01",
      userId: "user-id-01",
      userLatitude: -23.4148416,
      userLongitude: -46.5025251,
    });

    expect(checkIn.id).toEqual(expect.any(String));
  });

  it("Should not be able to check in twice in the same day", async () => {
    vi.setSystemTime(new Date(2026, 0, 16, 8, 0, 0));

    await sut.execute({
      gymId: "gym-id-01",
      userId: "user-id-01",
      userLatitude: -23.4148416,
      userLongitude: -46.5025251,
    });

    await expect(() =>
      sut.execute({
        gymId: "gym-id-01",
        userId: "user-id-01",
        userLatitude: -23.4148416,
        userLongitude: -46.5025251,
      }),
    ).rejects.toBeInstanceOf(MaxNumberOfCheckInsError);
  });

  it("Should not be able to check in twice but in different days", async () => {
    vi.setSystemTime(new Date(2026, 0, 16, 8, 0, 0));

    await sut.execute({
      gymId: "gym-id-01",
      userId: "user-id-01",
      userLatitude: -23.4148416,
      userLongitude: -46.5025251,
    });

    vi.setSystemTime(new Date(2026, 0, 18, 8, 0, 0));

    const { checkIn } = await sut.execute({
      gymId: "gym-id-01",
      userId: "user-id-01",
      userLatitude: -23.4148416,
      userLongitude: -46.5025251,
    });

    expect(checkIn.id).toEqual(expect.any(String));
  });

  it("Should not be able to check in on distant gym", async () => {
    gymsRepository.items.push({
      id: "gym-id-02",
      name: "JS Academy",
      description: "",
      phone: "",
      latitude: new Decimal(-23.473338),
      longitude: new Decimal(-46.2865066),
    });

    await expect(() =>
      sut.execute({
        gymId: "gym-id-02",
        userId: "user-id-01",
        userLatitude: -23.4148416,
        userLongitude: -46.5025251,
      }),
    ).rejects.toBeInstanceOf(MaxDistanceError);
  });
});
