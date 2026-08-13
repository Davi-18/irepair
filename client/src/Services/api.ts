import axios from "axios";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true, //envia o cookie httpOnly
    headers: {
        "Content-Type": "application/json",
    },
});

//Intercepta as chamadas que retornam 401, tentam refresh para tentar novamente a requisição
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        //cria _retry para verificar se ja o request ja foi tentado uma vez para evitar loops
        if (
            error.response?.status === 401 &&
            !originalRequest._retry &&
            originalRequest.url !== "/auth/refresh"
        ) {
            originalRequest._retry = true;

            await api.post("/auth/refresh");

            return api(originalRequest);
        }

        return Promise.reject(error);
    },
);
