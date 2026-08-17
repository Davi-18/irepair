import express from "express";
import { clientRoutes } from "../domains/clients/routes/ClientRoutes.js";
import { serviceOrderRoutes } from "../domains/serviceOrders/routes/ClientRoutes.js";
import { authRoutes } from "../domains/auth/auth.router.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

app.use(
    cors({
        origin: ["http://localhost:5173", "http://localhost:8080"], // path do front-end
        credentials: true,
    }),
);
app.use(express.json());
app.use(cookieParser());

app.use("/clients", clientRoutes);
app.use("/service-orders", serviceOrderRoutes);
app.use("/auth", authRoutes);

export { app };
