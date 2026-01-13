import type { Gym } from "@prisma/client";
import { hash } from "bcryptjs";
import type { GymsRepository } from "@/repositories/gyms-repository.js";
import { EmailAlreadyExistsError } from "./errors/email-already-exists-error.js";

interface CreateGymUseCaseRequest {
  name: string;
  description: string | null;
  phone: string | null;
  latitude: number;
  longitude: number;
}

interface CreateGymUseCaseResponse {
  gym: Gym;
}

export class CreateGymUseCase {
  constructor(private gymsRepository: GymsRepository) {}

  async execute({
    name,
    description,
    phone,
    latitude,
    longitude,
  }: CreateGymUseCaseRequest): Promise<CreateGymUseCaseResponse> {
    const gym = await this.gymsRepository.create({
      name,
      description,
      phone,
      latitude,
      longitude,
    });

    return {
      gym,
    };
  }
}
