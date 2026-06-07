import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";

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
message: "MP Fumigaciones ERP API Online",
});
});

app.get("/api/health", (req, res) => {
res.json({
status: "ok",
});
});

app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(`Servidor ejecutándose en puerto ${PORT}`);
});
