import { ResponseProduct, ResponseUser } from "./types/responseProducts";
import { API_BASE } from "./apiBase";

function normalizeCollectionPayload<T>(result: unknown): T[] {
    if (Array.isArray(result)) {
        return result as T[];
    }

    if (
        result &&
        typeof result === "object" &&
        "products" in result &&
        Array.isArray((result as { products?: unknown }).products)
    ) {
        return (result as { products: T[] }).products;
    }

    if (
        result &&
        typeof result === "object" &&
        "users" in result &&
        Array.isArray((result as { users?: unknown }).users)
    ) {
        return (result as { users: T[] }).users;
    }

    return [];
}

export async function loadProduct(): Promise<ResponseProduct[]> {
    const res = await fetch(`${API_BASE}/api/v1/products`, { cache: "no-store" });
    if (!res.ok) {
        return [];
    }

    const result = await res.json();
    return normalizeCollectionPayload<ResponseProduct>(result);
}

export async function loadUser(): Promise<ResponseUser[]> {
    const res = await fetch(`${API_BASE}/api/v1/users`, { cache: "no-store" });
    if (!res.ok) {
        return [];
    }

    const result = await res.json();
    return normalizeCollectionPayload<ResponseUser>(result);
}

export async function loadUserDetail(id: string): Promise<ResponseUser | null> {
    const res = await fetch(`${API_BASE}/api/v1/users/${id}`, {
        cache: "no-store",
    });
    if (!res.ok) {
        return null;
    }

    const result = await res.json();
    return result;
}
