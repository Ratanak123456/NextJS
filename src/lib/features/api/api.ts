import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE } from "@/lib/apiBase";

export const fakeStoreApi = createApi({
    reducerPath: "productApi",
    baseQuery: fetchBaseQuery({ baseUrl: API_BASE }),
    tagTypes: ["products"],
    endpoints: () => ({}),
});
