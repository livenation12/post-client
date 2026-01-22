import { api } from "@/config/axios-config"

export const createCategory = async (data: FormData) => {
     const res = await api.post("/categories", data);
     return res.data;
}