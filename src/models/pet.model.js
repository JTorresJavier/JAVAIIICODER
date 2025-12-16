// src/models/pet.model.js
import mongoose from "mongoose";

const petSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specie: { type: String, required: true }, // ejemplo: dog | cat
    age: { type: Number, required: true },
  },
  { timestamps: true }
);

export const PetModel = mongoose.model("Pet", petSchema);
