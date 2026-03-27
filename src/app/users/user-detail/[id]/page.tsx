import { loadUserDetail } from "@/lib/fetchData";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function Page({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const user = await loadUserDetail(id);
    if (!user) {
        notFound();
    }
    return (
        <div>
            <h1>{user.name}</h1>
            <h2>{user.email}</h2>
            <Image alt="user-image" src={user.avatar} width={200} height={200} unoptimized />
        </div>
    );
}
