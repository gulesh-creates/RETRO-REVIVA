import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { BRAND, whatsappUrl } from '../data/siteData';
import { WhatsAppIcon } from '../components/BrandIcons';

const GARMENTS = ['Oversized Tee', 'Shirt', 'Polo', 'Hoodie', 'Sweatshirt', 'Apron'] as const;
const PLACEMENTS = ['Center Chest', 'Left Chest Crest', 'Full Back', 'Front + Back'] as const;
const QUANTITIES = ['1 Piece (Gift)', '2–3 (Bundle Offer)', '10–50 Team', '100–250+ Bulk'] as const;
const THREADS = [
  { name: 'Yellow Gold', hex: '#eab308' },
  { name: 'Hoop Green', hex: '#15803d' },
  { name: 'Spool Orange', hex: '#ea580c' },
  { name: 'Jet Black', hex: '#0e1110' },
  { name: 'Pure White', hex: '#ffffff' },
] as const;

const PROCESS = [
  { step: '01', title: 'Send idea / logo', text: 'Share artwork, name or Hindi line on WhatsApp.', color: 'bg-[#facc15] text-[#0e1110]' },
  { step: '02', title: '.DST digitising', text: 'We convert your design into precision stitch paths.', color: 'bg-[#15803d] text-white' },
  { step: '03', title: '12-needle run', text: 'Hooping & direct sewing on our HSW 5G studio head.', color: 'bg-[#ea580c] text-white' },
  { step: '04', title: 'Pack & ship', text: 'Hand-trimmed QC & Pan-India / global dispatch.', color: 'bg-[#0e1110] text-[#facc15]' },
];

export function CustomPage() {
  const [garment, setGarment] = useState<(typeof GARMENTS)[number]>('Oversized Tee');
  const [placement, setPlacement] = useState<(typeof PLACEMENTS)[number]>('Center Chest');
  const [qty, setQty] = useState<(typeof QUANTITIES)[number]>('1 Piece (Gift)');
  const [thread, setThread] = useState<(typeof THREADS)[number]>(THREADS[0]);
  const [text, setText] = useState('अंत अस्ति प्रारंभ');
  const [org, setOrg] = useState('');

  useEffect(() => {
    document.title = 'Custom & Bulk Orders — RETRO REVIVAL';
  }, []);

  const darkCanvas = thread.name === 'Pure White' || thread.name === 'Yellow Gold';

  const briefUrl = whatsappUrl(
    [
      'Namaste RETRO REVIVAL Custom Studio,',
      org.trim() ? `Name / Company: ${org.trim()}` : '',
      `Garment: ${garment}`,
      `Placement: ${placement}`,
      `Quantity: ${qty}`,
      `Preferred Thread: ${thread.name}`,
      text.trim() ? `Text / Idea: ${text.trim()}` : '',
      'Please share pricing and dispatch timeline.',
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <section className="bg-[#f5f6f4] py-8 sm:py-14">
      <div className="rr-container">
        <span className="inline-block rounded bg-[#ea580c] px-2 py-0.5 text-[10px] font-extrabold text-white">
          1 PIECE TO 250+ CORPORATE
        </span>
        <h1 className="font-display mt-2 text-2xl font-black tracking-[-0.025em] text-[#0e1110] sm:text-4xl">
          Custom &amp; Bulk Embroidery
        </h1>
        <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#525954] sm:text-sm">
          Personal gifts, custom Hindi calligraphy, 200 company tees, and 250 embroidered aprons —
          stitched in-house in Nikol, Ahmedabad.
        </p>

        <ol className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-4 lg:grid-cols-4">
          {PROCESS.map((p) => (
            <li key={p.step} className="rounded-xl border border-[#e3e6e1] bg-white p-3.5 sm:p-5">
              <span className={`tabular inline-flex rounded px-2 py-0.5 text-[11px] font-black ${p.color}`}>
                {p.step}
              </span>
              <h2 className="font-display mt-2 text-sm font-extrabold text-[#0e1110] sm:text-lg">
                {p.title}
              </h2>
              <p className="mt-1 text-[11px] leading-snug text-[#525954] sm:text-xs">{p.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 grid grid-cols-1 gap-5 rounded-2xl border border-[#e3e6e1] bg-white p-4 sm:mt-10 sm:gap-8 sm:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div>
              <p className="text-xs font-bold text-[#0e1110]">1. Garment</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {GARMENTS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGarment(g)}
                    aria-pressed={garment === g}
                    className={`rr-press h-8 rounded-lg px-3 text-xs font-bold ${
                      garment === g
                        ? 'bg-[#0e1110] text-[#facc15]'
                        : 'border border-[#d6dbd6] bg-[#f5f6f4] text-[#0e1110] hover:border-[#15803d]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-[#0e1110]">2. Placement</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PLACEMENTS.map((pl) => (
                  <button
                    key={pl}
                    type="button"
                    onClick={() => setPlacement(pl)}
                    aria-pressed={placement === pl}
                    className={`rr-press h-8 rounded-lg px-3 text-xs font-bold ${
                      placement === pl
                        ? 'bg-[#15803d] text-white'
                        : 'border border-[#d6dbd6] bg-[#f5f6f4] text-[#0e1110] hover:border-[#15803d]'
                    }`}
                  >
                    {pl}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-[#0e1110]">3. Quantity</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {QUANTITIES.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQty(q)}
                    aria-pressed={qty === q}
                    className={`rr-press h-8 rounded-lg px-3 text-xs font-bold ${
                      qty === q
                        ? 'bg-[#ea580c] text-white'
                        : 'border border-[#d6dbd6] bg-[#f5f6f4] text-[#0e1110] hover:border-[#ea580c]'
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="c-text" className="block text-xs font-bold text-[#0e1110]">
                  4. Text / Hindi Line
                </label>
                <input
                  id="c-text"
                  type="text"
                  maxLength={48}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="font-deva mt-1.5 h-10 w-full rounded-lg border border-[#d6dbd6] bg-[#f5f6f4] px-3 text-sm text-[#0e1110]"
                />
              </div>
              <div>
                <label htmlFor="c-org" className="block text-xs font-bold text-[#0e1110]">
                  Name / Company
                </label>
                <input
                  id="c-org"
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder="Optional…"
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#d6dbd6] bg-[#f5f6f4] px-3 text-sm text-[#0e1110]"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-[#0e1110]">
                5. Thread Color: <span className="font-medium text-[#525954]">{thread.name}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {THREADS.map((t) => {
                  const active = t.name === thread.name;
                  return (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setThread(t)}
                      aria-pressed={active}
                      aria-label={`Select ${t.name} thread`}
                      className={`rr-press inline-flex h-9 w-9 items-center justify-center rounded-full border-2 ${
                        active ? 'border-[#0e1110] ring-2 ring-[#facc15]' : 'border-[#d6dbd6]'
                      }`}
                      style={{ backgroundColor: t.hex }}
                    >
                      {active && (
                        <Check
                          className={`h-4 w-4 ${
                            t.name === 'Pure White' || t.name === 'Yellow Gold'
                              ? 'text-[#0e1110]'
                              : 'text-white'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-xl border border-[#e3e6e1] bg-[#f5f6f4] p-4 sm:p-6 lg:col-span-5">
            <div>
              <p className="text-xs font-bold text-[#525954]">Stitch Preview</p>
              <div
                className={`mt-2 flex min-h-[130px] items-center justify-center rounded-xl border-2 border-dashed p-4 text-center ${
                  darkCanvas ? 'border-[#15803d] bg-[#0e1110]' : 'border-[#15803d] bg-white'
                }`}
              >
                <p
                  className="font-deva break-words text-2xl font-bold"
                  style={{ color: thread.hex }}
                >
                  {text.trim() || 'Your Custom Stitch'}
                </p>
              </div>
              <dl className="mt-4 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#525954]">Garment</dt>
                  <dd className="font-bold text-[#0e1110]">{garment}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#525954]">Placement</dt>
                  <dd className="font-bold text-[#0e1110]">{placement}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#525954]">Quantity</dt>
                  <dd className="font-bold text-[#0e1110]">{qty}</dd>
                </div>
              </dl>
            </div>

            <a
              href={briefUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rr-press btn-whatsapp inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-4 text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Send on WhatsApp ({BRAND.whatsappDisplay})
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
