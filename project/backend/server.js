import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js"; // Make sure this exists
import eventRoutes from "./routes/eventRoutes.js"; // Make sure this exists

dotenv.config({ path: './.env' });

console.log("MONGO_URI is:", process.env.MONGO_URI);

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/events", eventRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
