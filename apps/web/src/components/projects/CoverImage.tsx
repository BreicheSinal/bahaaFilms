"use client";

import Image from "next/image";
import { useState } from "react";

type CoverProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  onLoad?: () => void;
  onError?: () => void;
};

export default function CoverImage({ src, onError, ...props }: CoverProps) {
  const [failed, setFailed] = useState("");
  const bucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;
  // Local optimization competes with page navigation for localhost connections.
  const optimize = process.env.NODE_ENV === "production" && src.startsWith(`https://firebasestorage.googleapis.com/v0/b/${bucket}/o/`);

  return (
    <Image
      {...props}
      fill
      src={src}
      unoptimized={!optimize || failed === src}
      onError={() => {
        if (optimize && failed !== src) setFailed(src);
        else onError?.();
      }}
    />
  );
}
