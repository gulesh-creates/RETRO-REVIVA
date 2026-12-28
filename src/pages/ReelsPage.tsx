import { useEffect, useMemo, useState } from 'react';
import { BRAND, STUDIO_REELS, whatsappUrl } from '../data/siteData';
import { RealReelCard } from '../components/RealReelCard';
import { InstagramColorBadge, WhatsAppIcon } from '../components/BrandIcons';

const TAGS = ['All', 'Intro', 'Custom', 'Corporate', 'Process', 'Design'] as const;

export function ReelsPage() {
  const [activeTag, setActiveTag] = useState<(typeof TAGS)[number]>('All');

  useEffect(() => {
    document.title = 'Reels — RETRO REVIVAL Real Studio Videos';
  }, []);

  const filtered = useMemo(
    () => (activeTag === 'All' ? STUDIO_REELS : STUDIO_REELS.filter((r) => r.tag === activeTag)),
    [activeTag]
  );

  return (
    <section className="bg-white py-8 sm:py-14">
      <div className="rr-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded bg-[#15803d] px-2 py-0.5 text-[10px] font-extrabold text-white">
              REAL @retro.__revival REELS
            </span>
            <h1 className="font-display mt-2 text-2xl font-black tracking-[-0.025em] text-[#0e1110] sm:text-4xl">
              Studio Reels &amp; Work Videos
            </h1>
            <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#525954] sm:text-sm">
              Original reels from our Ahmedabad embroidery machine — playing directly with zero
              Instagram outer frame. Tap speaker icon on any video to unmute.
            </p>
          </div>
          <a
            href={`${BRAND.instagram}reels/`}
            target="_blank"
            rel="noopener noreferrer"
            className="rr-press inline-flex h-9 w-fit items-center gap-2 rounded-lg border border-[#d6dbd6] bg-white px-3.5 text-xs font-bold text-[#0e1110] hover:border-[#0e1110]"
          >
            <InstagramColorBadge className="h-4 w-4" />
            All 72 Reels
          </a>
        </div>

        <div
          role="group"
          aria-label="Filter reels"
          className="mt-5 flex flex-wrap gap-1.5 border-b border-[#e3e6e1] pb-4 sm:mt-7 sm:gap-2"
        >
          {TAGS.map((tag) => {
            const active = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                aria-pressed={active}
                className={`rr-press h-8 rounded-full px-3.5 text-xs font-bold sm:h-9 sm:px-4 ${
                  active
                    ? 'bg-[#0e1110] text-[#facc15]'
                    : 'border border-[#d6dbd6] bg-white text-[#0e1110] hover:border-[#15803d]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {filtered.map((reel) => (
            <article key={reel.id} className="flex h-full flex-col">
              <RealReelCard
                src={reel.src}
                poster={reel.poster}
                title={reel.shortTitle}
                badge={reel.tag}
                views={reel.views}
              />
              <div className="flex flex-1 flex-col pt-2.5">
                <h2 className="font-display text-sm font-extrabold leading-tight text-[#0e1110] sm:text-base">
                  {reel.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#525954] sm:text-xs">
                  {reel.note}
                </p>
                <div className="mt-auto flex items-center gap-1.5 pt-2.5">
                  <a
                    href={whatsappUrl(
                      `Namaste RETRO REVIVAL, I watched your reel "${reel.title}" and want to ask about price & ordering.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rr-press btn-whatsapp inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg px-2 text-[11px] sm:h-9 sm:text-xs"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                    Order
                  </a>
                  <a
                    href={`https://www.instagram.com/reel/${reel.igCode}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${reel.shortTitle} on Instagram`}
                    className="rr-press inline-flex h-8 items-center justify-center rounded-lg border border-[#d6dbd6] bg-white px-2.5 hover:border-[#0e1110] sm:h-9"
                  >
                    <InstagramColorBadge className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
