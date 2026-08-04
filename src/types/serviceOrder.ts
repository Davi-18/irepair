export type ServiceOrderStatus = "open" | "in_progress" | "done";

export interface ServiceOrder {
    id: number;
    client_id: number;
    device: string;
    issue: string;
    status: ServiceOrderStatus;
    created_at: string;
}
//declara explicitamente o create service data, pois a api usa camelCase para criação e snake_case para retornar
export interface CreateServiceOrderData {
    clientId: number;
    device: string;
    issue: string;
    status: ServiceOrderStatus;

}

