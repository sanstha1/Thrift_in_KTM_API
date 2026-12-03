import express from "express";
import cors from "cors";
import { authRouter } from "./routes/auth.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import "dotenv/config"
import { adminRouter } from "./routes/admin.routes.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors({
    origin:"http://localhost:3000", 
    credentials:true}));
app.use(express.json());

app.use("/api/auth",authRouter);

app.use(errorHandler)

app.use("/api/auth", authRouter);
app.use("/api/admin", adminRouter);

app.listen(5000, () =>{
    console.log("API running on http://localhost:5000");
});