"use client";

import Image from "next/image";
import { useState } from "react";

export function BrandMark({
  src,
  name,
  inverted = false,
}: {
  src?: string;
  name: string;
  inverted?: boolean;
}) {
  const [failed, setFailed] = useState(!src);

  if (!src || failed) {
    return (
      <div className="flex h-28 items-center justify-center px-4">
        <span
          className={`text-center font-serif text-3xl tracking-tight ${inverted ? "text-cream" : "text-forest"}`}
        >
          {name}
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-28">
      <div className="absolute inset-5">
        <Image
          src={src}
          alt={`${name} logo`}
          fill
          sizes="240px"
          className="object-contain"
          onError={() => setFailed(true)}
        />
      </div>
    </div>
  );
}

export function ProductPhoto({
  src,
  alt,
  fit = "contain",
  className = "",
  position = "center",
}: {
  src: string;
  alt: string;
  fit?: "contain" | "cover";
  className?: string;
  position?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative border border-line bg-white ${className}`}>
      {failed ? (
        <div className="flex h-full min-h-48 items-center justify-center px-6 text-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-ink">
              Photograph
            </p>
            <p className="mt-2 font-serif text-2xl text-forest">{alt}</p>
          </div>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 420px, 100vw"
          className={fit === "cover" ? "object-cover" : "object-contain"}
          style={{ objectPosition: position }}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
