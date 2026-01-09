import { compare } from "bcryptjs";
import { describe, expect, it } from "vitest";
import { InMemoryUsersRepository } from "@/repositories/in-memory/in-memory-users-repository.js";
import { EmailAlreadyExistsError } from "./errors/email-already-exists-error.js";
import { RegisterUseCase } from "./register.js";

describe("Register Use Case", () => {
  it("Should be able to register", async () => {
    const usersRepository = new InMemoryUsersRepository();
    const registerUseCase = new RegisterUseCase(usersRepository);

    const { user } = await registerUseCase.execute({
      name: "John Doe",
      email: "johndoe@email.com",
      password: "1234567",
    });

    expect(user.id).toEqual(expect.any(String));
    expect(user.name).toBe("John Doe");
  });

  it("Should hash user password upon registration", async () => {
    const usersRepository = new InMemoryUsersRepository();
    const registerUseCase = new RegisterUseCase(usersRepository);

    const { user } = await registerUseCase.execute({
      name: "John Doe",
      email: "johndoe@email.com",
      password: "1234567",
    });

    const isPasswordCorrectlyHashed = await compare("1234567", user.password_hash);

    expect(isPasswordCorrectlyHashed).toBe(true);
  });

  it("Should not be able do register with same email twice", async () => {
    const usersRepository = new InMemoryUsersRepository();
    const registerUseCase = new RegisterUseCase(usersRepository);

    const email = "johndoe@email.com";

    await registerUseCase.execute({
      name: "John Doe",
      email,
      password: "1234567",
    });

    await expect(() =>
      registerUseCase.execute({
        name: "John Doe",
        email,
        password: "1234567",
      }),
    ).rejects.toBeInstanceOf(EmailAlreadyExistsError);
  });
});
