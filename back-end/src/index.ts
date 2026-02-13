import express from "express";
import publicRoutes from "./routes/public";
import adminRoutes from "./routes/admin";
import dotenv from "dotenv";
import cors from "cors";
import mongoDBconnection from "./utils/mongodb.connection";
import cookieParser from "cookie-parser"
import { setSecurityHeaders } from "./middleware/security.headers";

// Load environment variables
dotenv.config();

await mongoDBconnection()

const app = express();


app.use(cookieParser())
app.use(express.json());
app.use(setSecurityHeaders)
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    exposedHeaders: ["Authorization"],
    credentials: true
}));


// Placeholder root
app.get("/", (req, res) => {
    res.send("Express TypeScript backend running!");
});

app.use(publicRoutes);
app.use(adminRoutes);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
