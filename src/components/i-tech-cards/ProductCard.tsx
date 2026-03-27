import {
    Card,
    CardAction,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import Image from "next/image";

function normalizeImageSrc(images: string[] | string): string | null {
    const raw = Array.isArray(images) ? images[0] : images;
    if (!raw) return null;

    const trimmed = raw.trim();
    if (!trimmed) return null;

    try {
        return new URL(trimmed).toString();
    } catch {
        try {
            const encoded = encodeURI(trimmed);
            return new URL(encoded).toString();
        } catch {
            return null;
        }
    }
}

export function ProductCard({
    title,
    description,
    images,
}: {
    title: string;
    description: string;
    images: string[] | string;
}) {
    const imageSrc = normalizeImageSrc(images);
    return (
        <>
            <Card className="relative mx-auto w-full max-w-sm pt-0">
                <div className="absolute inset-0 z-30 rounded-2xl" />
                {imageSrc ? (
                    <Image
                        src={imageSrc}
                        alt="image"
                        className="relative z-20 w-full object-contain rounded-2xl"
                        width={600}
                        height={600}
                        unoptimized
                    />
                ) : (
                    <div className="relative z-20 h-60 w-full rounded-2xl bg-muted" />
                )}
                <CardHeader>
                    <CardAction>
                        <Badge variant="secondary">Featured</Badge>
                    </CardAction>
                    <CardTitle>{title}</CardTitle>
                    <CardDescription className="line-clamp-2">
                        {description}
                    </CardDescription>
                </CardHeader>
                <CardFooter>
                    <Button className="w-full">View Event</Button>
                </CardFooter>
            </Card>
        </>
    );
}
