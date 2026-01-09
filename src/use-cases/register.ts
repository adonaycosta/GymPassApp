import type { User } from "@prisma/client";
import { hash } from "bcryptjs";
import type { UsersRepository } from "@/repositories/users-repository.js";
import { EmailAlreadyExistsError } from "./errors/email-already-exists-error.js";

interface registerUseCaseRequest {
  name: string;
  email: string;
  password: string;
}

interface registerUseCaseResponse {
  user: User;
}

export class RegisterUseCase {
  constructor(private usersRepository: UsersRepository) {}

  async execute({
    name,
    email,
    password,
  }: registerUseCaseRequest): Promise<registerUseCaseResponse> {
    const password_hash = await hash(password, 6);

    const userWithSameEmail = await this.usersRepository.findByEmail(email);

    if (userWithSameEmail) {
      throw new EmailAlreadyExistsError();
    }

    const user = await this.usersRepository.create({
      name,
      email,
      password_hash,
    });

    return {
      user,
    };
  }
}
