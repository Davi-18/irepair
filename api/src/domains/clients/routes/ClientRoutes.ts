import { Router } from "express";
import { ClientController } from "../controllers/ClientController.js";
import { authMiddleware } from "../../../middlewares/authMiddleware.js";

const clientRoutes = Router();
const clientController = new ClientController();

//protege as rotas
clientRoutes.use(authMiddleware);
//conecta os endpoints e metodos à respectiva função no controller
clientRoutes.post("/", clientController.create);

clientRoutes.get("/", clientController.getAll);

clientRoutes.get("/:id", clientController.getById);

clientRoutes.delete("/:id", clientController.delete);

clientRoutes.put("/:id", clientController.update);

export { clientRoutes };
