import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { BRAND, DESIGN_COLLECTIONS, STUDIO_REELS, whatsappUrl } from '../data/siteData';
import { PostCarouselCard } from '../components/PostCarouselCard';
import { RealReelCard } from '../components/RealReelCard';
import { InstagramColorBadge, WhatsAppIcon } from '../components/BrandIcons';

const PRODUCT_PILLS = ['Oversized Tees', 'Shirts', 'Polos', 'Hoodies', 'Custom Logos', 'Bulk Orders'];

export function HomePage() {
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const introReelRef = useRef<HTMLVideoElement>(null);

  const [introPlaying, setIntroPlaying] = useState(true);
  const [introMuted, setIntroMuted] = useState(true);

  useEffect(() => {
    document.title = 'RETRO REVIVAL — Machine-Embroidered Apparel · Ahmedabad';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      heroVideoRef.current?.pause();
      introReelRef.current?.pause();
      setIntroPlaying(false);
    }
  }, []);

  const toggleIntroPlay = () => {
    const v = introReelRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIntroPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setIntroPlaying(false);
    }
  };

  const toggleIntroMute = () => {
    const v = introReelRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIntroMuted(v.muted);
  };

  const introReel = STUDIO_REELS[0];
  const showcaseReels = STUDIO_REELS.slice(1, 5);
  const featuredPosts = DESIGN_COLLECTIONS.slice(0, 4);

  const directWa = whatsappUrl(
    'Namaste RETRO REVIVAL, I saw your website and want to order or ask about custom embroidery.'
  );

  return (
    <>
      {/* 1. Mobile-First Compact Hero with Live Running Embroidery Machine Video */}
      <section
        aria-label="RETRO REVIVAL Machine Embroidery Studio"
        className="relative overflow-hidden bg-white"
      >
        <video
          ref={heroVideoRef}
          src="/media/hero-embroidery.mp4"
          poster="/media/hero-embroidery-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[72%] w-full object-cover object-[49%_50%] sm:inset-0 sm:h-full sm:object-center"
        />

        {/* Smooth white top fade on phone keeping text razor-sharp and bottom stitching crystal-clear */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.97) 30%, rgba(255,255,255,0.82) 44%, rgba(255,255,255,0.34) 60%, rgba(255,255,255,0) 74%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden sm:block"
          style={{
            background:
              'linear-gradient(100deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.9) 46%, rgba(255,255,255,0.42) 78%, rgba(14,17,16,0.22) 100%)',
          }}
        />

        <div className="rr-container relative z-10 flex min-h-[470px] flex-col justify-start pt-5 pb-[185px] sm:min-h-[540px] sm:justify-center sm:py-14 lg:min-h-[600px]">
          <div className="max-w-xl">
            <h1 className="font-display text-[1.75rem] font-black leading-[1.06] tracking-[-0.03em] text-[#0e1110] sm:text-5xl lg:text-[3.75rem]">
              Machine-embroidered clothes. Built to outlast trends.
            </h1>

            <p className="mt-2.5 text-[12.5px] leading-[1.48] text-[#2c332e] sm:mt-4 sm:text-base sm:leading-relaxed">
              Heavyweight tees, shirts, polos &amp; hoodies stitched in-house on our 12-needle HSW
              5G machine in Ahmedabad. Never printed. Delivered across India.
            </p>

            {/* Tight Brand Clarity Pills */}
            <ul aria-label="Product range" className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
              {PRODUCT_PILLS.map((pill) => (
                <li
                  key={pill}
                  className="rounded-md border border-[#d6dbd6] bg-white/95 px-2 py-0.5 text-[10.5px] font-semibold text-[#0e1110] shadow-xs sm:px-3 sm:py-1 sm:text-xs sm:shadow-none"
                >
                  {pill}
                </li>
              ))}
            </ul>

            {/* Compact Side-by-Side Primary CTAs (fits cleanly on 1 row on 360px phone!) */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2 sm:mt-6 sm:gap-3">
              <Link
                to="/collections"
                className="rr-press inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0e1110] px-3.5 text-xs font-bold text-[#facc15] hover:bg-[#1f2622] sm:h-11 sm:px-6 sm:text-sm"
              >
                Explore Designs
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>

              <a
                href={directWa}
                target="_blank"
                rel="noopener noreferrer"
                className="rr-press btn-whatsapp inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 text-xs sm:h-11 sm:px-5 sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span className="sm:hidden">WhatsApp</span>
                <span className="hidden sm:inline">Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. High-Contrast Brand Stat Ribbon (Green + Yellow + Orange + Black) */}
      <section aria-label="Studio numbers" className="border-y border-[#e3e6e1] bg-[#f5f6f4]">
        <div className="rr-container grid grid-cols-2 gap-4 py-4 sm:grid-cols-4 sm:gap-6 sm:py-6">
          <div>
            <p className="tabular font-display text-xl font-black text-[#15803d] sm:text-3xl">
              ₹3.72L+
            </p>
            <p className="text-[11px] font-medium text-[#525954] sm:text-xs">
              40-Day challenge sales
            </p>
          </div>
          <div>
            <p className="tabular font-display text-xl font-black text-[#0e1110] sm:text-3xl">
              246K+
            </p>
            <p className="text-[11px] font-medium text-[#525954] sm:text-xs">
              Top studio reel views
            </p>
          </div>
          <div>
            <p className="tabular font-display text-xl font-black text-[#c2410c] sm:text-3xl">
              12-Needle
            </p>
            <p className="text-[11px] font-medium text-[#525954] sm:text-xs">
              HSW 5G in-house machine
            </p>
          </div>
          <div>
            <p className="tabular font-display text-xl font-black text-[#0e1110] sm:text-3xl">
              Pan-India
            </p>
            <p className="text-[11px] font-medium text-[#525954] sm:text-xs">
              + France, Germany &amp; UK
            </p>
          </div>
        </div>
      </section>

      {/* 3. REAL FOUNDER INTRO REEL (Zero Instagram Outer Frame!) */}
      <section aria-label="Meet RETRO REVIVAL Studio" className="bg-white py-10 sm:py-16">
        <div className="rr-container grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-10">
          {/* Actual @retro.__revival Day 35 Reel playing chromeless */}
          <div className="mx-auto w-full max-w-[260px] sm:max-w-[320px] md:col-span-5 md:max-w-[340px]">
            <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border-2 border-[#15803d] bg-[#0e1110] shadow-lg">
              <video
                ref={introReelRef}
                src={introReel.src}
                poster={introReel.poster}
                autoPlay
                muted={introMuted}
                loop
                playsInline
                aria-label={introReel.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-3 top-3 rounded-md bg-[#facc15] px-2 py-0.5 text-[10px] font-extrabold text-[#0e1110]">
                REAL STUDIO REEL
              </span>
              <div className="absolute right-3 top-3 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={toggleIntroPlay}
                  aria-label={introPlaying ? 'Pause intro reel' : 'Play intro reel'}
                  className="rr-press inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#15803d]"
                >
                  {introPlaying ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" />}
                </button>
                <button
                  type="button"
                  onClick={toggleIntroMute}
                  aria-label={introMuted ? 'Unmute intro reel' : 'Mute intro reel'}
                  className="rr-press inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#ea580c]"
                >
                  {introMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Right Brand Intro Narrative */}
          <div className="md:col-span-7">
            <span className="inline-block rounded-md bg-[#facc15] px-2.5 py-1 text-[11px] font-extrabold text-[#0e1110]">
              Meet RETRO REVIVAL
            </span>
            <h2 className="font-display mt-3 text-2xl font-black leading-tight tracking-[-0.025em] text-[#0e1110] sm:text-4xl">
              {BRAND.line}
            </h2>
            <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-[#525954] sm:text-base">
              Run by our founder in Nikol, Ahmedabad — every tee, hoodie, shirt and polo is hooped
              by hand and stitched directly under our commercial HSW 5G 12-needle head. Tap the
              speaker icon on the reel to hear the real studio story.
            </p>

            <ul className="mt-4 space-y-2 text-xs font-medium text-[#0e1110] sm:text-sm">
              {[
                'Direct multi-needle embroidery — zero cracking or peeling prints',
                'Ready catalogue drops + custom logos & Hindi calligraphy',
                'Single custom gifts to 200+ corporate uniform runs',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#15803d] text-white">
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Link
                to="/reels"
                className="rr-press inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0e1110] px-4 text-xs font-bold text-white hover:bg-[#15803d] sm:h-11 sm:px-5 sm:text-sm"
              >
                Watch All 7 Reels
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rr-press inline-flex h-10 items-center gap-2 rounded-lg border border-[#d6dbd6] bg-white px-4 text-xs font-bold text-[#0e1110] hover:border-[#0e1110] sm:h-11 sm:text-sm"
              >
                <InstagramColorBadge className="h-4 w-4" />
                {BRAND.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REAL 5-SLIDE CAROUSEL COLLECTIONS PREVIEW */}
      <section aria-label="Featured 5-slide Instagram collections" className="border-t border-[#e3e6e1] bg-[#f5f6f4] py-10 sm:py-16">
        <div className="rr-container">
          <div className="flex items-end justify-between gap-3 pb-5 sm:pb-8">
            <div>
              <h2 className="font-display text-xl font-black tracking-[-0.02em] text-[#0e1110] sm:text-3xl">
                Original Collections
              </h2>
              <p className="mt-1 text-xs text-[#525954] sm:text-sm">
                Swipe every card to see all 5 real photos from {BRAND.catalogueHandle}.
              </p>
            </div>
            <Link
              to="/collections"
              className="shrink-0 text-xs font-bold text-[#c2410c] underline underline-offset-4 hover:text-[#0e1110] sm:text-sm"
            >
              All 11 posts →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPosts.map((post) => (
              <PostCarouselCard key={post.id} item={post} compact />
            ))}
          </div>
        </div>
      </section>

      {/* 5. REAL @retro.__revival REELS STRIP (2-column sleek on mobile!) */}
      <section aria-label="More real studio reels" className="bg-white py-10 sm:py-16">
        <div className="rr-container">
          <div className="flex items-end justify-between gap-3 pb-5 sm:pb-8">
            <div>
              <h2 className="font-display text-xl font-black tracking-[-0.02em] text-[#0e1110] sm:text-3xl">
                More Studio Reels
              </h2>
              <p className="mt-1 text-xs text-[#525954] sm:text-sm">
                Real orders going through our machine — zero outer Instagram frame.
              </p>
            </div>
            <Link
              to="/reels"
              className="shrink-0 text-xs font-bold text-[#15803d] underline underline-offset-4 hover:text-[#0e1110] sm:text-sm"
            >
              See all →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
            {showcaseReels.map((reel) => (
              <RealReelCard
                key={reel.id}
                src={reel.src}
                poster={reel.poster}
                title={reel.shortTitle}
                badge={reel.tag}
                views={reel.views}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Custom & Bulk Banner (Bold Black + Yellow + Green WhatsApp) */}
      <section aria-label="Custom and corporate orders" className="bg-[#0e1110] py-10 text-white sm:py-14">
        <div className="rr-container flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="inline-block rounded bg-[#ea580c] px-2 py-0.5 text-[10px] font-extrabold text-white">
              CUSTOM &amp; BULK
            </span>
            <h2 className="font-display mt-2.5 text-2xl font-black leading-tight text-white sm:text-3xl">
              Need your own logo, Hindi name or 200 team tees?
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#d1d5db] sm:text-sm">
              Share your idea, pick garment &amp; thread shade, and get a direct quote from our
              Ahmedabad studio.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/custom"
              className="rr-press inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#facc15] px-5 text-xs font-extrabold text-[#0e1110] hover:bg-[#eab308] sm:h-11 sm:text-sm"
            >
              Custom Brief Builder
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={directWa}
              target="_blank"
              rel="noopener noreferrer"
              className="rr-press btn-whatsapp inline-flex h-10 items-center gap-1.5 rounded-lg px-5 text-xs sm:h-11 sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
