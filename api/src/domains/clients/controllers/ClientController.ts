import { ClientService } from "../services/ClientService.js";
import type { CreateClientData } from "../models/Client.js";
import type { Request, Response } from "express";
import { httpError } from "../../../errors/httpError.js";

class ClientController {
    clientService: ClientService;

    constructor() {
        this.clientService = new ClientService();
    }

    create = async (req: Request, res: Response) => {
        try {
            const createData: CreateClientData = req.body;
            //Chama o service e guarda o retorno
            const clientCreated = await this.clientService.create(createData);
            //retorna a client com codigo 201 created
            return res.status(201).json(clientCreated);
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
            const clientId = Number(req.params.id);
            await this.clientService.delete(clientId);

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
            const clientList = await this.clientService.getAll();

            return res.status(200).json(clientList);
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
            const clientId = Number(req.params.id);
            const client = await this.clientService.getById(clientId);

            return res.status(200).json(client);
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
            const clientId = Number(req.params.id);
            const updateData = req.body;
            const updatedClient = await this.clientService.update(
                clientId,
                updateData,
            );

            return res.status(200).json(updatedClient);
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

export { ClientController };
