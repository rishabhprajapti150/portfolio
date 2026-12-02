"use client";

import { portfolioData } from "@/lib/data";

export default function WhatsAppButton() {
  const href = `https://wa.me/${portfolioData.contact.whatsapp}?text=${encodeURIComponent(
    "Hi Rishabh, I saw your portfolio and would like to connect."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Rishabh on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-24 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
    >
      <svg viewBox="0 0 32 32" className="relative h-6 w-6 fill-current" aria-hidden="true">
        <path d="M16.004 3C8.82 3 3 8.82 3 16.002c0 2.293.6 4.533 1.74 6.51L3 29l6.65-1.712a12.94 12.94 0 0 0 6.354 1.66h.006C23.183 28.948 29 23.128 29 15.946 29 8.77 23.186 3 16.004 3Zm0 23.72h-.005a10.76 10.76 0 0 1-5.48-1.5l-.393-.233-3.946 1.016 1.054-3.846-.256-.395a10.71 10.71 0 0 1-1.65-5.76c0-5.94 4.835-10.773 10.78-10.773 5.94 0 10.773 4.832 10.773 10.717 0 5.94-4.836 10.774-10.877 10.774Zm5.91-8.068c-.324-.162-1.917-.946-2.214-1.054-.297-.108-.513-.162-.729.162-.216.324-.837 1.054-1.026 1.27-.189.216-.378.243-.702.081-.324-.162-1.368-.504-2.606-1.608-.963-.859-1.613-1.92-1.802-2.244-.189-.324-.02-.499.142-.66.146-.145.324-.378.486-.567.162-.189.216-.324.324-.54.108-.216.054-.405-.027-.567-.081-.162-.729-1.757-.999-2.405-.263-.632-.53-.546-.729-.556l-.621-.011a1.19 1.19 0 0 0-.864.405c-.297.324-1.134 1.108-1.134 2.702 0 1.594 1.161 3.135 1.323 3.351.162.216 2.285 3.49 5.537 4.893.774.334 1.378.534 1.849.683.777.247 1.484.212 2.043.129.623-.093 1.917-.784 2.188-1.54.27-.757.27-1.405.189-1.541-.081-.135-.297-.216-.621-.378Z" />
      </svg>
    </a>
  );
}
