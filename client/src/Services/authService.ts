import { api } from "./api";
export async function register(email:string,password:string){
    await api.post("/auth/register",{email,password})
}