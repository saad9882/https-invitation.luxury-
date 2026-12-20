"use client";

import React from "react";

/**
 * Official Wedding Assistant floral botanical crest matching the provided emblem.
 */
export function FloralEmblem({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Central vertical stem & crown bud */}
      <path d="M32 50V14" />
      <path d="M32 14c-2.5 3-3.5 6.5 0 10 3.5-3.5 2.5-7 0-10z" />

      {/* Upper symmetric floral wings / petals */}
      <path d="M32 22c-6-6-15-8-21-4 3 5 9 8 16 7" />
      <path d="M32 22c6-6 15-8 21-4-3 5-9 8-16 7" />

      {/* Mid scrolled botanical flourishes */}
      <path d="M32 28c-8-4-17-2-22 4 5 3 12 2 18-2" />
      <path d="M32 28c8-4 17-2 22 4-5 3-12 2-18-2" />

      {/* Outer sweeping tendrils & berries */}
      <path d="M32 34c-9-1-17 4-19 12 5 1 11-2 15-7" />
      <path d="M32 34c9-1 17 4 19 12-5 1-11-2-15-7" />

      {/* Delicate curled side accents */}
      <path d="M21 20c-3-4-7-5-10-3 1 3 4 5 7 5" />
      <path d="M43 20c3-4 7-5 10-3-1 3-4 5-7 5" />

      {/* Lower crossing stems */}
      <path d="M32 38c-5 5-9 10-12 15" />
      <path d="M32 38c5 5 9 10 12 15" />

      {/* Tiny botanical pearl dots */}
      <circle cx="15" cy="14" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="49" cy="14" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="11" cy="36" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="53" cy="36" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default FloralEmblem;
