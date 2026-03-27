const rawApiBase = process.env.NEXT_PUBLIC_API_URL ?? "https://api.escuelajs.co";

export const API_BASE = rawApiBase.replace(/\/+$/, "");
