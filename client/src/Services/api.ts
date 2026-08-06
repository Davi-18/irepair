import axios from "axios";

export const api = axios.create({
    baseURL: "https://trainee.fidelis.workers.dev/api",
    withCredentials: false,
    headers: {
        Authorization: "Bearer de07f083-6dd7-4b0c-905d-f57d90896108",
        "Content-Type": "application/json",
    },
});
