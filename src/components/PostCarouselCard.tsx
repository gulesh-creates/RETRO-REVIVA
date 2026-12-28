import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { DesignCollection } from '../data/siteData';
import { whatsappUrl } from '../data/siteData';
import { InstagramColorBadge, WhatsAppIcon } from './BrandIcons';

interface PostCarouselCardProps {
  item: DesignCollection;
  onOpenModal?: (item: DesignCollection, startSlide: number) => void;
  compact?: boolean;
}

export function PostCarouselCard({ item, onOpenModal, compact = false }: PostCarouselCardProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const total = item.slides.length;

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((i) => (i - 1 + total) % total);
  };

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((i) => (i + 1) % total);
  };

  const waUrl = whatsappUrl(
    `Namaste RETRO REVIVAL, I want to know the price and sizes for "${item.name}" (${item.garment}). https://www.instagram.com/p/${item.igPostCode}/`
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#e3e6e1] bg-white">
      {/* Multi-Slide Real Instagram Carousel Stage (NO outer Instagram chrome!) */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f5f6f4]">
        <button
          type="button"
          onClick={() => onOpenModal?.(item, slideIdx)}
          aria-label={`Open ${item.name} gallery (${slideIdx + 1} of ${total})`}
          className="block h-full w-full cursor-pointer"
        >
          <img
            src={item.slides[slideIdx]}
            alt={`${item.name} — slide ${slideIdx + 1} of ${total}`}
            width={600}
            height={750}
            loading="lazy"
            className="h-full w-full object-cover transition-opacity duration-200"
          />
        </button>

        {/* Slide counter pill */}
        {total > 1 && (
          <span className="tabular pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-[#0e1110]/80 px-2 py-0.5 text-[10px] font-bold text-[#facc15] backdrop-blur-xs">
            {slideIdx + 1}/{total}
          </span>
        )}

        {/* Prev / Next Arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label={`Previous photo of ${item.name}`}
              className="rr-press absolute left-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0e1110] shadow-sm hover:bg-[#facc15]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={`Next photo of ${item.name}`}
              className="rr-press absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0e1110] shadow-sm hover:bg-[#facc15]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            {/* Bottom Dot Indicator */}
            <div className="absolute inset-x-0 bottom-2.5 flex justify-center gap-1.5">
              {item.slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlideIdx(i);
                  }}
                  aria-label={`Show slide ${i + 1} of ${item.name}`}
                  aria-current={i === slideIdx ? 'true' : undefined}
                  className={`h-1.5 rounded-full transition-all duration-150 ${
                    i === slideIdx ? 'w-4 bg-[#facc15]' : 'w-1.5 bg-white/75 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Compact Mobile-Friendly Card Body */}
      <div className={`flex flex-1 flex-col justify-between ${compact ? 'p-3' : 'p-3.5 sm:p-4'}`}>
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className={`font-display font-extrabold leading-tight text-[#0e1110] ${compact ? 'text-base' : 'text-lg'}`}>
              {item.name}
            </h3>
            <span className="shrink-0 rounded bg-[#f5f6f4] px-1.5 py-0.5 text-[10px] font-bold text-[#15803d]">
              {total} photos
            </span>
          </div>
          <p className="mt-0.5 text-[11px] font-medium text-[#525954]">
            {item.garment} · {item.placement}
          </p>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rr-press btn-whatsapp inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg px-3 text-xs"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
            Ask Price
          </a>
          <a
            href={`https://www.instagram.com/p/${item.igPostCode}/`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${item.name} on Instagram`}
            className="rr-press inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-[#d6dbd6] bg-white px-2.5 text-xs font-bold text-[#0e1110] hover:border-[#0e1110]"
          >
            <InstagramColorBadge className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Post</span>
          </a>
        </div>
      </div>
    </article>
  );
}
