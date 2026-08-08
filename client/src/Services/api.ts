import axios from "axios";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true, //envia o cookie httpOnly
    headers: {
        "Content-Type": "application/json",
    },
});

//Redireciona para /login sempre que a API retornar 401
api.interceptors.response.use(
    (response) => response,
    (error) => {
        
        if (error.response?.status === 401) {
            window.dispatchEvent(new Event("unauthorized"));
        }
        return Promise.reject(error);
    },
);
