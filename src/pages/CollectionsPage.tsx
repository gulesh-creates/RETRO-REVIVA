import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  BRAND,
  DESIGN_COLLECTIONS,
  whatsappUrl,
  type CollectionCategory,
  type DesignCollection,
} from '../data/siteData';
import { PostCarouselCard } from '../components/PostCarouselCard';
import { InstagramColorBadge, WhatsAppIcon } from '../components/BrandIcons';

const CATEGORIES: CollectionCategory[] = [
  'All',
  'Wildlife',
  'Devotional',
  'Rider & Street',
  'Nature',
];

export function CollectionsPage() {
  const [category, setCategory] = useState<CollectionCategory>('All');
  const [modalState, setModalState] = useState<{ item: DesignCollection; index: number } | null>(
    null
  );
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.title = 'Collections — RETRO REVIVAL Original 5-Slide Posts';
  }, []);

  useEffect(() => {
    if (!modalState) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = window.requestAnimationFrame(() => closeRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalState(null);
      if (e.key === 'ArrowRight') {
        setModalState((s) => (s ? { ...s, index: (s.index + 1) % s.item.slides.length } : null));
      }
      if (e.key === 'ArrowLeft') {
        setModalState((s) =>
          s ? { ...s, index: (s.index - 1 + s.item.slides.length) % s.item.slides.length } : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [modalState]);

  const filtered = useMemo(
    () =>
      category === 'All'
        ? DESIGN_COLLECTIONS
        : DESIGN_COLLECTIONS.filter((item) => item.category === category),
    [category]
  );

  return (
    <section className="bg-[#f5f6f4] py-8 sm:py-14">
      <div className="rr-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded bg-[#facc15] px-2 py-0.5 text-[10px] font-extrabold text-[#0e1110]">
              55 REAL PHOTOS · 11 POSTS
            </span>
            <h1 className="font-display mt-2 text-2xl font-black tracking-[-0.025em] text-[#0e1110] sm:text-4xl">
              Original Instagram Collections
            </h1>
            <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#525954] sm:text-sm">
              Every card bundles all 5 original photos from that {BRAND.catalogueHandle} post —
              flip with arrows or dots, or tap any photo to zoom all 5 slides together.
            </p>
          </div>
          <a
            href={BRAND.catalogue}
            target="_blank"
            rel="noopener noreferrer"
            className="rr-press inline-flex h-9 w-fit items-center gap-2 rounded-lg border border-[#d6dbd6] bg-white px-3.5 text-xs font-bold text-[#0e1110] hover:border-[#0e1110]"
          >
            <InstagramColorBadge className="h-4 w-4" />
            {BRAND.catalogueHandle}
          </a>
        </div>

        {/* Reflowable Compact Filter Pills */}
        <div
          role="group"
          aria-label="Filter collections"
          className="mt-5 flex flex-wrap gap-1.5 border-b border-[#dde1dc] pb-4 sm:mt-7 sm:gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={active}
                className={`rr-press h-8 rounded-full px-3.5 text-xs font-bold sm:h-9 sm:px-4 ${
                  active
                    ? 'bg-[#0e1110] text-[#facc15]'
                    : 'border border-[#d6dbd6] bg-white text-[#0e1110] hover:border-[#15803d]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Multi-Slide Carousel Cards Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <PostCarouselCard
              key={item.id}
              item={item}
              onOpenModal={(design, startIndex) => setModalState({ item: design, index: startIndex })}
            />
          ))}
        </div>
      </div>

      {/* Full 5-Slide Collection Lightbox Modal */}
      {modalState && (
        <div
          role="presentation"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-xs sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalState(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="collection-modal-title"
            className="overscroll-contain relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl bg-white shadow-2xl md:grid-cols-12"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setModalState(null)}
              aria-label="Close gallery"
              className="rr-press absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#0e1110] shadow-md hover:bg-[#0e1110] hover:text-[#facc15]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative bg-[#0e1110] md:col-span-7">
              <div className="relative aspect-[4/5] w-full md:aspect-auto md:h-[580px]">
                <img
                  src={modalState.item.slides[modalState.index]}
                  alt={`${modalState.item.name} slide ${modalState.index + 1}`}
                  className="h-full w-full object-contain"
                />
                {modalState.item.slides.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setModalState((s) =>
                          s
                            ? { ...s, index: (s.index - 1 + s.item.slides.length) % s.item.slides.length }
                            : null
                        )
                      }
                      aria-label="Previous slide"
                      className="rr-press absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0e1110] hover:bg-[#facc15]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setModalState((s) =>
                          s ? { ...s, index: (s.index + 1) % s.item.slides.length } : null
                        )
                      }
                      aria-label="Next slide"
                      className="rr-press absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0e1110] hover:bg-[#facc15]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* All 5 Thumbnail Strip */}
              <div className="flex gap-2 overflow-x-auto bg-[#0e1110] p-2.5">
                {modalState.item.slides.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setModalState((s) => (s ? { ...s, index: i } : null))}
                    aria-label={`View slide ${i + 1}`}
                    className={`h-14 w-12 shrink-0 overflow-hidden rounded border-2 ${
                      i === modalState.index ? 'border-[#facc15]' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between p-5 sm:p-7 md:col-span-5">
              <div>
                <span className="inline-block rounded bg-[#15803d] px-2 py-0.5 text-[10px] font-bold text-white">
                  {modalState.item.category}
                </span>
                <h2
                  id="collection-modal-title"
                  className="font-display mt-2 text-2xl font-black text-[#0e1110] sm:text-3xl"
                >
                  {modalState.item.name}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#c2410c]">
                  {modalState.item.garment} · {modalState.item.placement}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#525954]">
                  {modalState.item.summary}
                </p>
                <div className="mt-4 rounded-lg border border-[#e3e6e1] bg-[#f5f6f4] p-3 text-xs text-[#0e1110]">
                  <p className="font-bold text-[#15803d]">Pinned Studio Offer</p>
                  <p className="mt-0.5">Buy 2 Get 15% Off · Buy 3 Get 1 Free · Ships Pan-India</p>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <a
                  href={whatsappUrl(
                    `Namaste RETRO REVIVAL, I want price & sizes for "${modalState.item.name}" (${modalState.item.garment}). https://www.instagram.com/p/${modalState.item.igPostCode}/`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rr-press btn-whatsapp inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Ask Price on WhatsApp
                </a>
                <a
                  href={`https://www.instagram.com/p/${modalState.item.igPostCode}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rr-press inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#d6dbd6] bg-white px-4 text-xs font-bold text-[#0e1110] hover:border-[#0e1110]"
                >
                  <InstagramColorBadge className="h-4 w-4" />
                  View Original Instagram Post
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
