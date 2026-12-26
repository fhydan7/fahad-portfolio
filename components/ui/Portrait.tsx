import Image from "next/image";
import { profile } from "@/lib/content/profile";

export function Portrait({ size, preload = false }: { size: number; preload?: boolean }) {
  return (
    <Image
      src="/fahad-dahish.jpg" alt={`Portrait of ${profile.name}`} width={size} height={size}
      preload={preload} className="portrait" style={{ width: size, height: size }}
    />
  );
}
