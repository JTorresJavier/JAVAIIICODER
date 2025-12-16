// src/routes/index.js
import { Router } from "express";

import mocksRouter from "./mocks.router.js";
import usersRouter from "./users.router.js";
import petsRouter from "./pets.router.js";

const router = Router();

// /api/mocks/...
router.use("/mocks", mocksRouter);

// GET reales para comprobar inserción
router.use("/users", usersRouter);
router.use("/pets", petsRouter);

export default router;
