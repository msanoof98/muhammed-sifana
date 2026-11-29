import { useEffect, useRef, useState } from 'react';
import { FLOW_VIDEO_SLOTS, type VideoAssetId } from '../../constants/twilightTokens';

interface CinematicSlotProps {
  assetId: VideoAssetId;
  active: boolean;
  loop?: boolean;
  className?: string;
  onEnded?: () => void;
}

/**
 * Dedicated slot for verified Google Flow / Veo 24fps cinematic footage
 * with responsive 16:9 desktop & 9:16 mobile source selection and poster frames.
 */
export function CinematicSlot({
  assetId,
  active,
  loop = true,
  className = '',
  onEnded,
}: CinematicSlotProps) {
  const slot = FLOW_VIDEO_SLOTS[assetId];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !slot.verified) return;
    if (active) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [active, slot.verified]);

  if (!slot.verified) {
    return null;
  }

  const src = isMobile ? slot.mobileSrc : slot.desktopSrc;
  const poster = isMobile ? slot.mobilePoster : slot.desktopPoster;

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      muted
      loop={loop}
      playsInline
      preload="auto"
      onEnded={onEnded}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full object-cover ${className}`}
    />
  );
}
