import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

interface RealReelCardProps {
  src: string;
  poster?: string;
  title: string;
  badge?: string;
  views?: string;
  autoPlay?: boolean;
  onExpand?: () => void;
}

/**
 * Chromeless native HTML5 vertical video card for REAL @retro.__revival reels.
 * Zero Instagram outer frame, zero comments/likes box — only pure moving reel video.
 */
export function RealReelCard({
  src,
  poster,
  title,
  badge,
  views,
  autoPlay = false,
  onExpand,
}: RealReelCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !autoPlay) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      vid
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  }, [autoPlay]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
  };

  return (
    <div
      onClick={onExpand}
      className={`group relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-[#0e1110] ${
        onExpand ? 'cursor-pointer' : ''
      }`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        aria-label={title}
        className="h-full w-full object-cover"
      />

      {/* Subtle bottom readability gradient only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
      />

      {badge && (
        <span className="pointer-events-none absolute left-2 top-2 z-10 rounded bg-[#facc15] px-1.5 py-0.5 text-[10px] font-extrabold text-[#0e1110]">
          {badge}
        </span>
      )}

      {/* Minimal Play/Pause & Mute controls anchored bottom-right (clears top baked-in reel captions) */}
      <div className="absolute bottom-2.5 right-2 z-10 flex items-center gap-1.5">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? `Unmute ${title}` : `Mute ${title}`}
          className="rr-press inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/75 text-white hover:bg-[#ea580c] sm:h-8 sm:w-8"
        >
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? `Pause ${title}` : `Play ${title}`}
          className="rr-press inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/75 text-white hover:bg-[#15803d] sm:h-8 sm:w-8"
        >
          {playing ? (
            <Pause className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" />
          )}
        </button>
      </div>

      {/* Tiny title overlay bottom-left */}
      <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-[4.5rem]">
        <p className="truncate font-display text-xs font-bold text-white sm:text-sm">{title}</p>
        {views && <p className="text-[10px] font-semibold text-[#facc15]">{views} views</p>}
      </div>
    </div>
  );
}
