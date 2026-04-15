import axios from "axios";

const baseUrl = process.env.NEXT_PUBLIC_API || "http://localhost:3000";

export const ApiService = axios.create({
    baseURL: baseUrl,
    headers: {
        "Content-Type": "application/json"
    }
});