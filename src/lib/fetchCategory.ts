import { Category } from "./types/responseProducts";
import { API_BASE } from "./apiBase";

export async function getCategory() {
    const res = await fetch(`${API_BASE}/api/v1/categories`, {
        cache: "no-store",
    });
    const data: Category[] = await res.json();
    return data;
}
