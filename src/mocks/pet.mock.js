// src/mocks/pet.mock.js
import { faker } from "@faker-js/faker";

/**
 * Genera 1 mascota mock (para mockingpets o para insertar)
 */
export const buildMockPet = () => {
  return {
    name: faker.animal.dog(), // podés cambiar a faker.person.firstName() si preferís
    specie: faker.helpers.arrayElement(["dog", "cat"]),
    age: faker.number.int({ min: 1, max: 15 }),
  };
};

/**
 * Genera N mascotas mock
 */
export const buildMockPets = (count = 50) => {
  return Array.from({ length: count }, () => buildMockPet());
};
