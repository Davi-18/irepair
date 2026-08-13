import express from "express";
import { clientRoutes } from "../domains/clients/routes/ClientRoutes";
import { serviceOrderRoutes } from "../domains/serviceOrders/routes/ClientRoutes";
import { authRoutes } from "../domains/auth/auth.router";
import cookieParser from "cookie-parser";
import cors from "cors"

const app = express();

app.use(
    cors({
        origin: "http://localhost:5173", // path do front-end
        credentials: true, 
    }),
);
app.use(express.json());
app.use(cookieParser());

app.use("/clients", clientRoutes);
app.use("/service-orders", serviceOrderRoutes);
app.use("/auth", authRoutes);

export { app };
