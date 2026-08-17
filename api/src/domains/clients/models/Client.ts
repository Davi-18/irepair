export interface Client{
    id:number;
    name:string;
    email:string;
    phone:string;
    createdAt:string;
}
export type CreateClientData= Omit<Client,"id"|"createdAt">;
