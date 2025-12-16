// src/mocks/user.mock.js
import { faker } from "@faker-js/faker";
import { hashPassword } from "../utils/crypto.js";

/**
 * Genera 1 usuario mock con:
 * - password: "coder123" encriptada
 * - role: user/admin aleatorio
 * - pets: []
 * - formato estilo Mongo (incluye _id) para el GET mockingusers
 */
export const buildMockUser = async () => {
  const hashed = await hashPassword("coder123");

  return {
    // faker genera un ObjectId-like string para simular Mongo
    _id: faker.database.mongodbObjectId(),

    first_name: faker.person.firstName(),
    last_name: faker.person.lastName(),
    email: faker.internet.email().toLowerCase(),

    password: hashed,
    role: faker.helpers.arrayElement(["user", "admin"]),

    pets: [],
    __v: 0, // típico de documentos de Mongo
  };
};

/**
 * Genera N usuarios mock (para /mockingusers)
 */
export const buildMockUsers = async (count = 50) => {
  // Importante: como hay hashing async, usamos Promise.all
  const users = await Promise.all(Array.from({ length: count }, () => buildMockUser()));
  return users;
};

/**
 * Genera usuarios listos para INSERTAR en la DB.
 * Ojo: acá NO agregamos _id/__v porque Mongoose se encarga.
 */
export const buildUsersForInsert = async (count = 1) => {
  const hashed = await hashPassword("coder123");

  return Array.from({ length: count }, () => ({
    first_name: faker.person.firstName(),
    last_name: faker.person.lastName(),
    email: faker.internet.email().toLowerCase(),
    password: hashed,
    role: faker.helpers.arrayElement(["user", "admin"]),
    pets: [],
  }));
};
