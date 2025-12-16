// src/routes/users.router.js
import { Router } from "express";
import { UserModel } from "../models/user.model.js";

const router = Router();

/**
 * GET /api/users
 * Sirve para comprobar que el POST /generateData insertó usuarios.
 */
router.get("/", async (req, res) => {
  const users = await UserModel.find().lean();
  res.json({ status: "success", payload: users });
});

export default router;
