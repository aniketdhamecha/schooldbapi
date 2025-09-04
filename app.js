import express from "express";
import dotenv from "dotenv";
import cors from "cors";                // ✅ import cors
import schoolRoutes from "./routes/schoolRoutes.js";

dotenv.config();

const app = express();

// ✅ Enable CORS (default allows all origins)
app.use(cors());

// If you want to restrict origins, do this instead:
// app.use(cors({
//   origin: "http://localhost:3000",   // your frontend URL
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   credentials: true
// }));

app.use(express.json());

// Routes
app.use("/api", schoolRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
