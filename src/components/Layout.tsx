import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { MapPin, Menu, X } from 'lucide-react';
import { BRAND, whatsappUrl } from '../data/siteData';
import { PhoenixMark } from './PhoenixMark';
import { InstagramColorBadge, WhatsAppIcon } from './BrandIcons';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/collections', label: 'Collections' },
  { to: '/reels', label: 'Reels' },
  { to: '/custom', label: 'Custom & Bulk' },
  { to: '/studio', label: 'Studio' },
] as const;

export function Layout() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const directWa = whatsappUrl(
    'Namaste RETRO REVIVAL, I saw your website and want to order or ask about custom embroidery.'
  );

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0e1110]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[#facc15] focus:px-3 focus:py-2 focus:text-xs focus:font-bold focus:text-[#0e1110]"
      >
        Skip to content
      </a>

      {/* Slim Compact Studio Offer Strip (Black + Yellow + Orange — straight from their reel overlays) */}
      <div className="bg-[#0e1110] text-white">
        <div className="rr-container flex items-center justify-between gap-2 py-1.5 text-[11px] sm:text-xs">
          <p className="truncate font-medium">
            <span className="font-bold text-[#facc15]">OFFER:</span> Buy 2 Get 15% Off · Buy 3 Get
            1 Free
            <span className="hidden text-[#d1d5db] sm:inline"> · Pan-India Delivery</span>
          </p>
          <a
            href={directWa}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-1.5 font-semibold text-[#25d366] hover:text-[#4ade80] sm:inline-flex"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span className="tabular">{BRAND.whatsappDisplay}</span>
          </a>
        </div>
      </div>

      {/* Compact Sticky White Header */}
      <header className="sticky top-0 z-40 border-b border-[#e3e6e1] bg-white/95 backdrop-blur-md">
        <div className="rr-container flex h-14 items-center justify-between gap-3 sm:h-16">
          <Link to="/" className="flex shrink-0 items-center gap-2 text-[#0e1110]">
            <PhoenixMark size={32} plate="#0e1110" stroke="#eab308" className="sm:h-9 sm:w-9" />
            <div className="flex flex-col leading-none">
              <span
                translate="no"
                className="font-display whitespace-nowrap text-[15px] font-extrabold tracking-[-0.02em] text-[#0e1110] sm:text-lg"
              >
                RETRO REVIVAL
              </span>
              <span className="mt-0.5 whitespace-nowrap text-[10px] font-semibold text-[#15803d] sm:text-[11px]">
                Embroidery Studio
              </span>
            </div>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold active:scale-[0.96] ${
                    isActive
                      ? 'bg-[#0e1110] text-[#facc15]'
                      : 'text-[#374151] hover:bg-[#f5f6f4] hover:text-[#0e1110]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={directWa}
              target="_blank"
              rel="noopener noreferrer"
              className="rr-press btn-whatsapp inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-xs sm:h-10 sm:px-4 sm:text-[13px]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Order on WhatsApp</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="rr-press inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d6dbd6] bg-white text-[#0e1110] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="border-t border-[#e3e6e1] bg-white px-4 py-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-semibold ${
                      isActive ? 'bg-[#0e1110] text-[#facc15]' : 'text-[#0e1110] hover:bg-[#f5f6f4]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-2 flex gap-2 border-t border-[#e3e6e1] pt-3">
                <a
                  href={directWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rr-press btn-whatsapp inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rr-press inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#d6dbd6] bg-white py-2.5 text-xs font-bold text-[#0e1110]"
                >
                  <InstagramColorBadge className="h-4 w-4" />
                  Instagram
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      {/* Crisp White / Black / Green / Yellow / Orange Footer */}
      <footer className="border-t-2 border-[#0e1110] bg-[#f5f6f4] text-[#0e1110]">
        <div className="rr-container py-10 sm:py-14">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <PhoenixMark size={36} plate="#0e1110" stroke="#eab308" />
                <span translate="no" className="font-display text-lg font-extrabold tracking-[-0.02em]">
                  RETRO REVIVAL
                </span>
              </Link>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#525954] sm:text-sm">
                Machine-embroidered oversized tees, shirts, polos, hoodies and custom bulk apparel
                crafted in-house on our HSW 5G 12-needle head in Nikol, Ahmedabad.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rr-press inline-flex items-center gap-2 rounded-lg border border-[#d6dbd6] bg-white px-3 py-2 text-xs font-bold text-[#0e1110] hover:border-[#0e1110]"
                >
                  <InstagramColorBadge className="h-4 w-4" />
                  {BRAND.instagramHandle}
                </a>
                <a
                  href={BRAND.catalogue}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rr-press inline-flex items-center gap-2 rounded-lg border border-[#d6dbd6] bg-white px-3 py-2 text-xs font-bold text-[#0e1110] hover:border-[#0e1110]"
                >
                  <InstagramColorBadge className="h-4 w-4" />
                  {BRAND.catalogueHandle}
                </a>
              </div>
            </div>

            <nav aria-label="Footer navigation" className="lg:col-span-3">
              <h3 className="font-display text-sm font-extrabold text-[#0e1110]">Pages</h3>
              <ul className="mt-3 space-y-2 text-xs font-medium text-[#525954] sm:text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="hover:text-[#15803d]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-4">
              <h3 className="font-display text-sm font-extrabold text-[#0e1110]">Studio &amp; Order</h3>
              <div className="mt-3 space-y-2.5 text-xs text-[#525954] sm:text-sm">
                <a
                  href={BRAND.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 hover:text-[#15803d]"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ea580c]" aria-hidden="true" />
                  <span>
                    {BRAND.address[0]}
                    <br />
                    {BRAND.address[1]}
                  </span>
                </a>
                <a
                  href={directWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rr-press btn-whatsapp inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span className="tabular">{BRAND.whatsappDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[#dde1dc] pt-5 text-[11px] text-[#525954] sm:flex-row sm:items-center sm:text-xs">
            <p>© {new Date().getFullYear()} RETRO REVIVAL · Nikol, Ahmedabad.</p>
            <p>
              <span className="font-semibold text-[#15803d]">Ships All Over India</span> · France ·
              Germany · London
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
