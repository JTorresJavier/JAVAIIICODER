// src/routes/pets.router.js
import { Router } from "express";
import { PetModel } from "../models/pet.model.js";

const router = Router();

/**
 * GET /api/pets
 * Sirve para comprobar que el POST /generateData insertó mascotas.
 */
router.get("/", async (req, res) => {
  const pets = await PetModel.find().lean();
  res.json({ status: "success", payload: pets });
});

export default router;
