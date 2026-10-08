"use client";

import { useEffect, useState } from "react";

type DeferredCloudVideoProps = {
  className?: string;
  style?: React.CSSProperties;
};

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

export default function DeferredCloudVideo({
  className = "",
  style,
}: DeferredCloudVideoProps) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia;
    if (
      media("(prefers-reduced-motion: reduce)").matches ||
      media("(max-width: 767px)").matches ||
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
        ?.saveData
    ) {
      return;
    }

    const idleWindow = window as IdleWindow;
    const enableVideo = () => setIsReady(true);
    if (idleWindow.requestIdleCallback) {
      const idleId = idleWindow.requestIdleCallback(enableVideo, { timeout: 1800 });
      return () => idleWindow.cancelIdleCallback?.(idleId);
    }

    const timeoutId = window.setTimeout(enableVideo, 900);
    return () => window.clearTimeout(timeoutId);
  }, []);

  if (!isReady) return null;

  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      controlsList="nodownload nofullscreen"
      disablePictureInPicture
      className={`pointer-events-none absolute inset-0 hidden h-full w-full object-cover md:block ${className}`}
      aria-hidden="true"
      style={style}
    >
      <source src="/Clouds.mp4" type="video/mp4" />
    </video>
  );
}
