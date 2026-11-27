"use client";

import { useEnquiry } from "@/components/ui/EnquiryContext";

// Sticky conversion bar on small screens (the navbar button is hidden there).
export default function MobileCTA() {
  const { openEnquiry } = useEnquiry();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/20 bg-black/85 p-3 backdrop-blur-md sm:hidden">
      <button
        type="button"
        onClick={() => openEnquiry()}
        className="min-h-12 w-full bg-gold font-display text-lg tracking-widest text-black active:bg-gold-light"
      >
        JOIN NOW
      </button>
    </div>
  );
}
