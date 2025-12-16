// src/utils/crypto.js
import bcrypt from "bcrypt";

// Hashea un texto (ej: "coder123") con bcrypt
export const hashPassword = async (plainPassword) => {
  const saltRounds = 10;
  return bcrypt.hash(plainPassword, saltRounds);
};
