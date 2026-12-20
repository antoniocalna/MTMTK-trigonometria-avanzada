interface HeaderProps {
  darkMode: boolean;
  onToggleDark: () => void;
}

export function Header({ darkMode, onToggleDark }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-sm bg-[#faf7f2]/90 dark:bg-[#0e1117]/90 border-b border-stone-200/80 dark:border-slate-800/80 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Open book emblem + LA MATEMATECA clickable to lamatemateca.ai.studio */}
        <a
          href="https://lamatemateca.ai.studio/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1c2b8c] dark:focus-visible:ring-[#7c93ff] rounded-lg py-1 pr-2 whitespace-nowrap shrink-0"
          title="Ir a La Matemateca"
        >
          {/* Open book emblem SVG */}
          <svg
            viewBox="0 0 36 28"
            className="w-8 h-6 shrink-0 text-[#1c2b8c] dark:text-[#99acff] transition-transform duration-200 group-hover:scale-105"
            fill="none"
            aria-hidden="true"
          >
            {/* Left page */}
            <path
              d="M3 5.5C3 4.4 3.9 3.5 5 3.5H13.5C15.98 3.5 18 5.52 18 8V24.5C18 22.84 16.66 21.5 15 21.5H5C3.9 21.5 3 20.6 3 19.5V5.5Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Right page */}
            <path
              d="M33 5.5C33 4.4 32.1 3.5 31 3.5H22.5C20.02 3.5 18 5.52 18 8V24.5C18 22.84 19.34 21.5 21 21.5H31C32.1 21.5 33 20.6 33 19.5V5.5Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Subtle page lines */}
            <path
              d="M7.5 9H13.5M7.5 13H13.5M22.5 9H28.5M22.5 13H28.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.6"
            />
          </svg>
          <span className="font-brand text-lg sm:text-xl font-black tracking-tight uppercase text-stone-900 dark:text-[#f3f0ea] group-hover:text-[#1c2b8c] dark:group-hover:text-[#99acff] transition-colors">
            LA MATEMATECA
          </span>
        </a>

        {/* Right: Clickable green/brass banker's desk lamp for light/dark toggle */}
        <button
          type="button"
          onClick={onToggleDark}
          aria-label={
            darkMode
              ? 'Encender la lámpara para volver al modo claro'
              : 'Apagar la lámpara para activar el modo oscuro'
          }
          title={
            darkMode
              ? 'Encender lámpara (modo claro)'
              : 'Apagar lámpara (modo oscuro)'
          }
          className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-transparent hover:border-stone-200 dark:hover:border-slate-700 hover:bg-stone-100/70 dark:hover:bg-slate-800/70 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1c2b8c] dark:focus-visible:ring-[#7c93ff] shrink-0"
        >
          <span className="hidden sm:inline text-xs font-medium text-stone-500 dark:text-slate-400">
            {darkMode ? 'Encender luz' : 'Apagar luz'}
          </span>
          <svg
            viewBox="0 0 42 40"
            className="w-9 h-9 shrink-0"
            fill="none"
            aria-hidden="true"
          >
            {/* Warm light cone when lamp is ON (light mode) */}
            {!darkMode && (
              <path
                d="M12 19L5 34H31L26 19H12Z"
                fill="url(#lampGlow)"
                opacity="0.7"
              />
            )}
            <defs>
              <linearGradient id="lampGlow" x1="18" y1="19" x2="18" y2="35" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fde68a" stopOpacity="0.9" />
                <stop offset="1" stopColor="#fef3c7" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Brass base */}
            <path
              d="M14 35H32C32 32.8 29.8 31.5 27.5 31.5H18.5C16.2 31.5 14 32.8 14 35Z"
              fill="#b88c3a"
              stroke="#8c6724"
              strokeWidth="1.2"
            />
            {/* Brass curved stem */}
            <path
              d="M23 31.5V22.5C23 19.5 26 18.5 26 15.5V13"
              stroke="#b88c3a"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Brass finial */}
            <circle cx="19" cy="10" r="1.8" fill="#c99e48" />

            {/* Banker's green glass shade */}
            <path
              d="M11 19C11 13.8 14.5 10.8 19.2 10.8C23.9 10.8 27.4 13.8 27.4 19H11Z"
              fill={darkMode ? '#14532d' : '#15803d'}
              stroke={darkMode ? '#0f3d21' : '#166534'}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Subtle glass highlight */}
            <path
              d="M14.2 15.5C15.1 13.8 16.8 12.8 18.8 12.8"
              stroke={darkMode ? '#4ade80' : '#bbf7d0'}
              strokeWidth="1.3"
              strokeLinecap="round"
              opacity={darkMode ? '0.35' : '0.8'}
            />

            {/* Pull chain */}
            <line
              x1="21.5"
              y1="19"
              x2="21.5"
              y2="24.5"
              stroke="#c99e48"
              strokeWidth="1.2"
            />
            <circle cx="21.5" cy="25.4" r="1.4" fill="#d4af37" />

            {/* Bulb glint inside shade when ON */}
            {!darkMode && (
              <ellipse cx="19.2" cy="19.2" rx="4.5" ry="1.4" fill="#fef08a" />
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}
