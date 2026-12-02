"use client";

import { useState } from "react";
import { X } from "lucide-react";

type Img = { src: string; alt: string };

export default function ProjectGallery({ images }: { images: Img[] }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  if (images.length === 0) return null;
  const current = images[active];

  return (
    <div>
      <button
        onClick={() => setZoom(true)}
        className="block w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50"
        aria-label={`Open ${current.alt}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current.src}
          alt={current.alt}
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
          loading="lazy"
        />
      </button>

      {images.length > 1 && (
        <div className="mt-3 flex gap-2">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setActive(i)}
              className={`overflow-hidden rounded-md border transition ${
                i === active ? "border-zinc-900" : "border-zinc-200 opacity-60 hover:opacity-100"
              }`}
              aria-label={`Show ${img.alt}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt="" className="h-10 w-16 object-cover object-top" loading="lazy" />
            </button>
          ))}
        </div>
      )}

      {zoom && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setZoom(false)}
          role="dialog"
          aria-label={current.alt}
        >
          <button
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={current.src} alt={current.alt} className="max-h-[90vh] max-w-full rounded-lg" />
        </div>
      )}
    </div>
  );
}
