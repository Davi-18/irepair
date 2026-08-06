import { ServiceOrderService } from "../services/ServiceOrderService.js";
import type { CreateServiceOrderData } from "../models/ServiceOrder.js";
import type { Request, Response } from "express";
import { httpError } from "../../../errors/httpError.js";

class ServiceOrderController {
    serviceOrderService: ServiceOrderService;

    constructor() {
        this.serviceOrderService = new ServiceOrderService();
    }

    create = async (req: Request, res: Response) => {
        try {
            const createData: CreateServiceOrderData = req.body;
            //Chama o service e guarda o retorno
            const serviceOrderCreated =
                await this.serviceOrderService.create(createData);
            //retorna a serviceOrder com codigo 201 created
            return res.status(201).json(serviceOrderCreated);
        } catch (e) {
            if (e instanceof httpError) {
                return res.status(e.statusCode).json({ erro: e.message });
            } else {
                let error = e as Error;
                return res.status(500).json({ erro: error.message });
            }
        }
    };

    delete = async (req: Request, res: Response) => {
        try {
            const serviceOrderId = Number(req.params.id);
            await this.serviceOrderService.delete(serviceOrderId);

            return res.sendStatus(204);
        } catch (e) {
            if (e instanceof httpError) {
                return res.status(e.statusCode).json({ erro: e.message });
            } else {
                let error = e as Error;
                return res.status(500).json({ erro: error.message });
            }
        }
    };

    getAll = async (req: Request, res: Response) => {
        try {
            const filter = req.query.isCompleted as string;

            const serviceOrderList =
                await this.serviceOrderService.getAll(filter);

            return res.status(200).json(serviceOrderList);
        } catch (e) {
            if (e instanceof httpError) {
                return res.status(e.statusCode).json({ erro: e.message });
            } else {
                let error = e as Error;
                return res.status(500).json({ erro: error.message });
            }
        }
    };

    getById = async (req: Request, res: Response) => {
        try {
            const serviceOrderId = Number(req.params.id);
            const serviceOrder =
                await this.serviceOrderService.getById(serviceOrderId);

            return res.status(200).json(serviceOrder);
        } catch (e) {
            if (e instanceof httpError) {
                return res.status(e.statusCode).json({ erro: e.message });
            } else {
                let error = e as Error;
                return res.status(500).json({ erro: error.message });
            }
        }
    };

    update = async (req: Request, res: Response) => {
        try {
            const serviceOrderId = Number(req.params.id);
            const updateData = req.body;
            const updatedServiceOrder = await this.serviceOrderService.update(
                serviceOrderId,
                updateData,
            );

            return res.status(200).json(updatedServiceOrder);
        } catch (e) {
            if (e instanceof httpError) {
                return res.status(e.statusCode).json({ erro: e.message });
            } else {
                let error = e as Error;
                return res.status(500).json({ erro: error.message });
            }
        }
    };
}

export { ServiceOrderController };
