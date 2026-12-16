import Image from "next/image";
import { ServiceIcon } from "@/components/ui";
import type { Service } from "@/lib/services";

/** Category tints for the placeholder (used until a real photo is set via `image` in services.ts) */
const tints: Record<Service["category"], string> = {
  Pension: "from-brand-800 to-brand-600",
  "Family & records": "from-brass-700 to-brass-500",
  Health: "from-[#244A47] to-[#4C7C76]",
  "Veteran Support": "from-brand-900 to-brand-700",
};

export default function ServiceImage({
  s,
  className = "",
  priority = false,
  alt,
}: {
  s: Service;
  className?: string;
  priority?: boolean;
  alt?: string;
}) {
  if (s.image) {
    return (
      <div className={`relative overflow-hidden bg-brand-100 ${className}`}>
        <Image
          src={s.image}
          alt={alt ?? s.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${tints[s.category]} ${className}`}
    >
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(255,255,255,.22)_1px,transparent_1.5px)] [background-size:20px_20px]" />
      <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30">
        <ServiceIcon name={s.icon} className="h-10 w-10 text-white" />
      </span>
    </div>
  );
}
