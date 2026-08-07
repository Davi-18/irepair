import express from "express";
import { clientRoutes} from "../domains/clients/routes/ClientRoutes";
import { serviceOrderRoutes } from "../domains/serviceOrders/routes/ClientRoutes";
import { authRoutes } from "../domains/auth/auth.router";

const app = express();

app.use(express.json()); 

app.use("/clients",clientRoutes);
app.use("/service-orders",serviceOrderRoutes);
app.use("/auth",authRoutes);

export {app};

