// src/config/db.js
import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    // Toma la URL de tu .env (MONGO_URL)
    const uri = process.env.MONGO_URL;

    if (!uri) {
      throw new Error("Falta MONGO_URL en el .env");
    }

    await mongoose.connect(uri);
    console.log("✅ MongoDB conectado");
  } catch (error) {
    console.error("❌ Error conectando a MongoDB:", error.message);
  }
};
