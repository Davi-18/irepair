import type { Client,CreateClientData } from "../models/Client";
import { prisma } from "../../../config/prismaClient";
import type { PrismaClient } from "../../../../generated/prisma/client.js";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { httpError } from "../../../errors/httpError.js";

class ClientService {
    prisma: PrismaClient;

    constructor() {
        this.prisma = prisma;
    }

    async create({ name, email, phone }: CreateClientData) {
        //Verifica se todas as propriedades foram recebidas
        if (name && email && phone) {
            const newClientData: CreateClientData = {
                name,
                email,
                phone,
            };
            const createdClient = await this.prisma.client.create({
                data: newClientData,
            });

            return createdClient;
        } else {
            throw new httpError(
                "Obrigatorio fornecer nome, email e telefone!",
                400,
            );
        }
    }

    async delete(id: number) {
        try {
            await prisma.client.delete({ where: { id } });
        } catch (e) {
            //catch gera um e que por padrão é unknow
            const error = e as Error;
            // Código P2025 = "Registro não encontrado para a operação"
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === "P2025"
            ) {
                throw new httpError(
                    `Cliente de id: ${id} não encontrada!`,
                    404,
                );
            }
            throw error; // Outros erros são lançados diretamente
        }
    }

    async getAll() {
        let clientList = await this.prisma.client.findMany();

        return clientList;
    }
    async getById(id: number) {
        const client = await this.prisma.client.findUnique({ where: { id } });
        //se a client for nula retorna o erro
        if (client) {
            return client;
        } else {
            throw new httpError(`Cliente de id: ${id} não encontrada!`, 404);
        }
    }

    async update(id: number, clientData: CreateClientData) {
        try {
            const updatedClient = await this.prisma.client.update({
                where: { id },
                data: clientData
            });
            return updatedClient;
        } catch (e) {
            //catch gera um e que por padrão é unknow
            const error = e as Error;
            // Código P2025 = "Registro não encontrado para a operação"
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === "P2025"
            ) {
                throw new httpError(
                    `Cliente de id: ${id} não encontrada!`,
                    404,
                );
            }
            throw error; // Outros erros são lançados diretamente
        }
    }
}

export { ClientService };