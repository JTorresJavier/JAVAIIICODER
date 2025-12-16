// src/routes/mocks.router.js
import { Router } from "express";
import { buildMockPets } from "../mocks/pet.mock.js";
import { buildMockUsers, buildUsersForInsert } from "../mocks/user.mock.js";
import { PetModel } from "../models/pet.model.js";
import { UserModel } from "../models/user.model.js";

const router = Router();

/**
 * ✅ (1) Migración del endpoint /mockingpets
 * Ahora vive en: /api/mocks/mockingpets
 * Devuelve mascotas fake (NO inserta en DB)
 */
router.get("/mockingpets", (req, res) => {
  const pets = buildMockPets(50); // si querés, podés hacerlo dinámico
  res.json({ status: "success", payload: pets });
});

/**
 * ✅ (2) GET /mockingusers
 * Genera 50 usuarios con formato estilo Mongo (incluye _id)
 * NO inserta en DB, solo devuelve.
 */
router.get("/mockingusers", async (req, res) => {
  const users = await buildMockUsers(50);
  res.json({ status: "success", payload: users });
});

/**
 * ✅ (3) POST /generateData
 * Recibe { users: number, pets: number }
 * Genera e INSERTA en Mongo la cantidad indicada.
 *
 * Ruta: /api/mocks/generateData
 */
router.post("/generateData", async (req, res) => {
  try {
    // Tomamos valores del body. Si no vienen, 0.
    const usersCount = Number(req.body.users ?? 0);
    const petsCount = Number(req.body.pets ?? 0);

    // Validación simple
    if (usersCount < 0 || petsCount < 0) {
      return res.status(400).json({
        status: "error",
        message: "users y pets deben ser números >= 0",
      });
    }

    // 1) Generamos data lista para insertarse
    const usersToInsert = usersCount > 0 ? await buildUsersForInsert(usersCount) : [];
    const petsToInsert = petsCount > 0 ? buildMockPets(petsCount) : [];

    // 2) Insertamos en DB (insertMany)
    const insertedUsers = usersToInsert.length ? await UserModel.insertMany(usersToInsert) : [];
    const insertedPets = petsToInsert.length ? await PetModel.insertMany(petsToInsert) : [];

    // 3) Respondemos qué se insertó
    return res.json({
      status: "success",
      message: "Datos generados e insertados correctamente",
      inserted: {
        users: insertedUsers.length,
        pets: insertedPets.length,
      },
    });
  } catch (error) {
    // Si choca por unique email, acá lo vas a ver (por eso faker email es random)
    return res.status(500).json({
      status: "error",
      message: "Error generando/inserando data",
      error: error.message,
    });
  }
});

export default router;
