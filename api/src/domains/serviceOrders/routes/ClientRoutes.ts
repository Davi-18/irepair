import { Router } from "express";
import { ServiceOrderController } from "../controllers/ServiceOrderController";

const serviceOrderRoutes = Router();
const serviceOrderController = new ServiceOrderController();

//conecta os endpoints e metodos à respectiva função no controller

serviceOrderRoutes.post("/", serviceOrderController.create);

serviceOrderRoutes.get("/", serviceOrderController.getAll);

serviceOrderRoutes.get("/:id", serviceOrderController.getById);

serviceOrderRoutes.delete("/:id", serviceOrderController.delete);

serviceOrderRoutes.put("/:id", serviceOrderController.update);

export { serviceOrderRoutes };
