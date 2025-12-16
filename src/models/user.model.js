// src/models/user.model.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },

    email: { type: String, required: true, unique: true, index: true },

    // Password ya encriptada (hash bcrypt)
    password: { type: String, required: true },

    // user | admin
    role: { type: String, enum: ["user", "admin"], default: "user" },

    // En esta entrega piden que sea array vacío (en mocks)
    // y cuando se inserte, quede como []
    pets: { type: Array, default: [] },
  },
  { timestamps: true }
);

export const UserModel = mongoose.model("User", userSchema);
