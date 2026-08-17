export type ServiceOrderStatus = "open" | "inProgress" | "done";

export interface ServiceOrder {
    id: number;
    clientId: number;
    device: string;
    issue: string;
    status: ServiceOrderStatus;
    createdAt: Date;
};

export type CreateServiceOrderData = Omit<ServiceOrder,"id"|"createdAt">;


