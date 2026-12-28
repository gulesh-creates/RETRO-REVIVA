export function PhoenixMark({
  size = 44,
  stroke = '#c9a45c',
  plate = '#0b0a09',
  className = '',
}: {
  size?: number;
  stroke?: string;
  plate?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="38" fill={plate} stroke={stroke} strokeWidth="1.5" />
      <circle
        cx="40"
        cy="40"
        r="33.5"
        stroke={stroke}
        strokeOpacity="0.32"
        strokeWidth="0.9"
        strokeDasharray="2.5 2.5"
      />
      <path d="M40 16L43.2 24.5L40 28.5L36.8 24.5L40 16Z" fill={stroke} />
      <path d="M40 28.5L43.8 43L40 60.5L36.2 43L40 28.5Z" fill={stroke} />
      <path
        d="M36 33L16 22L22 33L14 35L26 42L19 46L34 48"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35.5 39L23 36.5L33.5 44.5"
        stroke={stroke}
        strokeOpacity="0.72"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 33L64 22L58 33L66 35L54 42L61 46L46 48"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44.5 39L57 36.5L46.5 44.5"
        stroke={stroke}
        strokeOpacity="0.72"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36.5 52L32 62M43.5 52L48 62"
        stroke={stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
