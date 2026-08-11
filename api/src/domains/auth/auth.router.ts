import { Router } from "express";
import { AuthController } from "./auth.controller";
import { authMiddleware } from "../../middlewares/authMiddleware";
const authRoutes = Router();
const authController = new AuthController();

authRoutes.post("/register", authController.register);

authRoutes.post("/login", authController.login);

authRoutes.post("/logout", authController.logout);

authRoutes.post("/refresh", authController.refresh)

authRoutes.get("/me", authMiddleware, authController.me);

export { authRoutes };
