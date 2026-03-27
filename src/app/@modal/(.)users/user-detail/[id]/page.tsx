import Modal from "@/components/i-tech-modal/Modal";
import { loadUserDetail } from "@/lib/fetchData";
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
    return <Modal user={user} />;
}
