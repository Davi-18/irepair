export type ServiceOrderStatus = "open" | "inProgress" | "done";

export interface ServiceOrder {
    id: number;
    clientId: number;
    device: string;
    issue: string;
    status: ServiceOrderStatus;
    createdAt: string;
}
//declara explicitamente o create service data, pois a api usa camelCase para criação e snake_case para retornar
export interface CreateServiceOrderData {
    clientId: number;
    device: string;
    issue: string;
    status: ServiceOrderStatus;

}

