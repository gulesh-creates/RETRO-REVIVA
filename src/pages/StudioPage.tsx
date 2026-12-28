import { useEffect } from 'react';
import { ArrowUpRight, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { BRAND, FAQ_ITEMS, whatsappUrl } from '../data/siteData';
import { InstagramColorBadge, WhatsAppIcon } from '../components/BrandIcons';

export function StudioPage() {
  useEffect(() => {
    document.title = 'Studio & FAQ — RETRO REVIVAL Ahmedabad';
  }, []);

  const visitWa = whatsappUrl(
    'Namaste RETRO REVIVAL, I would like to visit your Nikol, Ahmedabad studio.'
  );

  return (
    <section className="bg-white py-8 sm:py-14">
      <div className="rr-container">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <span className="inline-block rounded bg-[#facc15] px-2 py-0.5 text-[10px] font-extrabold text-[#0e1110]">
              NIKOL, AHMEDABAD
            </span>
            <h1 className="font-display mt-2 text-2xl font-black leading-tight tracking-[-0.025em] text-[#0e1110] sm:text-4xl">
              From one room to wardrobes across India &amp; Europe.
            </h1>
            <p className="mt-3 text-xs leading-relaxed text-[#525954] sm:text-sm">
              Built around one promise — <strong>“Not every logo deserves to be printed.”</strong>{' '}
              In our 40-day Instagram challenge we hit our ₹1.4L goal in 25 days, crossed{' '}
              <strong>₹3,72,910+</strong> by Day 35, and shipped custom pieces to Gujarat,
              Maharashtra, Delhi, MP, J&amp;K, France, Germany and London.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={visitWa}
                target="_blank"
                rel="noopener noreferrer"
                className="rr-press btn-whatsapp inline-flex h-10 items-center gap-1.5 rounded-lg px-4 text-xs sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Book Studio Visit
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rr-press inline-flex h-10 items-center gap-2 rounded-lg border border-[#d6dbd6] bg-white px-4 text-xs font-bold text-[#0e1110] hover:border-[#0e1110] sm:text-sm"
              >
                <InstagramColorBadge className="h-4 w-4" />
                {BRAND.instagramHandle}
              </a>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="overflow-hidden rounded-2xl border-2 border-[#0e1110] bg-[#f5f6f4]">
              <img
                src="/instagram/reels/day-35-studio.jpg"
                alt="Founder operating the HSW 5G 12-needle embroidery machine in Nikol, Ahmedabad"
                width={720}
                height={1280}
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#e3e6e1] bg-[#f5f6f4] p-5 sm:p-7">
            <h2 className="font-display text-lg font-extrabold text-[#0e1110] sm:text-xl">
              Workshop Address
            </h2>
            <div className="mt-3 space-y-2.5 text-xs text-[#525954] sm:text-sm">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ea580c]" />
                <span>
                  {BRAND.address[0]}
                  <br />
                  {BRAND.address[1]}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#15803d]" />
                {BRAND.hours}
              </p>
            </div>
            <a
              href={BRAND.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#15803d] underline underline-offset-4"
            >
              Open in Google Maps
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="rounded-xl border border-[#e3e6e1] bg-[#f5f6f4] p-5 sm:p-7">
            <h2 className="font-display text-lg font-extrabold text-[#0e1110] sm:text-xl">
              Embroidery Care Guide
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-[#525954] sm:text-sm">
              <li className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
                Turn inside-out before a gentle cold wash.
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
                Avoid bleach or harsh brushing on threadwork.
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
                Iron or steam inside-out to keep raised stitches crisp.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#e3e6e1] pt-8 sm:mt-14 sm:pt-12">
          <h2 className="font-display text-xl font-black text-[#0e1110] sm:text-2xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 border-t border-[#e3e6e1]">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="group border-b border-[#e3e6e1]">
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 text-left text-sm font-bold text-[#0e1110] hover:text-[#15803d] group-open:text-[#15803d]">
                  <span>{item.q}</span>
                  <span aria-hidden="true" className="text-lg font-normal text-[#ea580c]">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <p className="max-w-2xl pb-4 text-xs leading-relaxed text-[#525954] sm:text-sm">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
