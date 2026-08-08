export interface Client {
    id: number;
    name: string;
    phone: string;
    email: string;
    createdAt: string;
}

// O que mandamos no corpo do POST (sem id e createdAt, que são gerados pelo servidor)
export type CreateClientData = Omit<Client, "id" | "createdAt">;
