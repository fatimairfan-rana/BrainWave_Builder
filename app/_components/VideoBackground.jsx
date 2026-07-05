"use client";

import React from "react";

const VIDEO_SRC = "/videos/3141208-uhd_3840_2160_25fps.mp4";

export default function VideoBackground({ children, className = "" }) {
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full min-h-full min-w-full object-cover"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>
      <div
        className="absolute inset-0 bg-black/70"
        aria-hidden
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}