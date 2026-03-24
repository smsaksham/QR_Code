import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import {connectDB} from "./db.connection.js";
dotenv.config();
//app use 
connectDB();

const app = express();
app.use(express.json());
app.use(cors());
app.use(cookieParser());

//routes
import qrRoutes from "./routes/qrRoutes.js"
app.use("/api/qr",qrRoutes);

app.listen(process.env.PORT || 8000,()=>console.log("server is running port 8000"));
