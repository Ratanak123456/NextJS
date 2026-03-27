import axios from "axios";
import { UploadResponse } from "./types/upload";
import { API_BASE } from "./apiBase";

function toAbsoluteImageUrl(url: string): string {
    if (url.startsWith("http://") || url.startsWith("https://")) {
        return url;
    }
    if (url.startsWith("/")) {
        return `${API_BASE}${url}`;
    }
    return `${API_BASE}/${url}`;
}

export async function uploadImageToServer(file: File): Promise<UploadResponse> {
    const formData = new FormData();
    formData.append("file", file);


    const response = await axios.post<UploadResponse>(
        `${API_BASE}/api/v1/files/upload`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },
    );

    return {
        ...response.data,
        location: toAbsoluteImageUrl(response.data.location),
    };
}

export async function uploadImage(file: File) {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch(`${API_BASE}/api/v1/files/upload`, {
        method: "POST",
        body: fd,
    });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`Upload failed (${res.status}): ${text}`);
    }
    const data = await res.json();
    const url = data.location as string | undefined;
    if (!url) throw new Error("Upload succeeded but no image URL returned");
    return toAbsoluteImageUrl(url);
}
