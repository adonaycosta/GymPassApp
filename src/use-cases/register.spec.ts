import { compare } from "bcryptjs";
import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryUsersRepository } from "@/repositories/in-memory/in-memory-users-repository.js";
import { EmailAlreadyExistsError } from "./errors/email-already-exists-error.js";
import { RegisterUseCase } from "./register.js";

let usersRepository: InMemoryUsersRepository;
let sut: RegisterUseCase;

describe("Register Use Case", () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository();
    sut = new RegisterUseCase(usersRepository);
  });

  it("Should be able to register", async () => {
    const { user } = await sut.execute({
      name: "John Doe",
      email: "johndoe@email.com",
      password: "1234567",
    });

    expect(user.id).toEqual(expect.any(String));
    expect(user.name).toBe("John Doe");
  });

  it("Should hash user password upon registration", async () => {
    const { user } = await sut.execute({
      name: "John Doe",
      email: "johndoe@email.com",
      password: "1234567",
    });

    const isPasswordCorrectlyHashed = await compare("1234567", user.password_hash);

    expect(isPasswordCorrectlyHashed).toBe(true);
  });

  it("Should not be able do register with same email twice", async () => {
    const email = "johndoe@email.com";

    await sut.execute({
      name: "John Doe",
      email,
      password: "1234567",
    });

    await expect(() =>
      sut.execute({
        name: "John Doe",
        email,
        password: "1234567",
      }),
    ).rejects.toBeInstanceOf(EmailAlreadyExistsError);
  });
});
