import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB conectado"))
  .catch((err) => console.log("Error MongoDB:", err.message));

app.get("/", (req, res) => {
  res.json({
    message: "MP Fumigaciones ERP API",
  });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

const users = [
  {
    id: 1,
    email: "admin@mp.com",
    password: "123456",
    role: "admin",
  },
];

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email);

  if (!user) {
    return res.status(401).json({
      error: "Usuario no encontrado",
    });
  }

  if (user.password !== password) {
    return res.status(401).json({
      error: "Contraseña incorrecta",
    });
  }

  res.json({
    token: "token-demo",
    user,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});