import type {
    ServiceOrder,
    ServiceOrderStatus,
    CreateServiceOrderData,
} from "../models/ServiceOrder.js";
import { prisma } from "../../../config/prismaClient.js";
import type { PrismaClient } from "../../../../generated/prisma/client.js";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { httpError } from "../../../errors/httpError.js";

class ServiceOrderService {
    prisma: PrismaClient;

    constructor() {
        this.prisma = prisma;
    }

    async create(serviceOrderData: CreateServiceOrderData) {
        //verifica se todas as propriedades estão preenchidas
        if (
            Object.values(serviceOrderData).every(
                (value) => value !== undefined,
            )
        ) {
            const createdServiceOrder = await this.prisma.serviceOrder.create({
                data: serviceOrderData,
            });
            return createdServiceOrder;
        } else {
            throw new httpError("Obrigatorio fornecer todos os valores!", 400);
        }
    }

    async delete(id: number) {
        try {
            await prisma.serviceOrder.delete({ where: { id } });
        } catch (e) {
            //catch gera um e que por padrão é unknow
            const error = e as Error;
            // Código P2025 = "Registro não encontrado para a operação"
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === "P2025"
            ) {
                throw new httpError(`Ordem de id: ${id} não encontrada!`, 404);
            }
            throw error; // Outros erros são lançados diretamente
        }
    }

    async getAll(filter: string) {
        let serviceOrderList: ServiceOrder[];
        //verifica o filtro para fazer a chamda do banco
        let filterStatus: ServiceOrderStatus | undefined;
        if (filter === "open" || filter === "inProgress" || filter === "done") {
            filterStatus = filter;
        }
        if (filterStatus) {
            serviceOrderList = await this.prisma.serviceOrder.findMany({
                where: { status: filterStatus },
            });
        } else {
            serviceOrderList = await this.prisma.serviceOrder.findMany();
        }

        return serviceOrderList;
    }
    async getById(id: number) {
        const serviceOrder = await this.prisma.serviceOrder.findUnique({
            where: { id },
        });
        //se a serviceOrder for nula retorna o erro
        if (serviceOrder) {
            return serviceOrder;
        } else {
            throw new httpError(`Ordem de id: ${id} não encontrada!`, 404);
        }
    }

    async update(id: number, serviceOrderData: CreateServiceOrderData) {
        try {
            const updatedServiceOrder = await this.prisma.serviceOrder.update({
                where: { id },
                data: serviceOrderData,
            });
            return updatedServiceOrder;
        } catch (e) {
            //catch gera um e que por padrão é unknow
            const error = e as Error;
            // Código P2025 = "Registro não encontrado para a operação"
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === "P2025"
            ) {
                throw new httpError(`Ordem de id: ${id} não encontrada!`, 404);
            }
            throw error; // Outros erros são lançados diretamente
        }
    }
}

export { ServiceOrderService };
