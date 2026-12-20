export function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 dark:text-slate-400">
        <p className="text-center sm:text-left">
          <strong className="font-semibold text-stone-700 dark:text-slate-200">
            La Matemateca.
          </strong>{' '}
          Creada por Antonio Calzadilla.
        </p>

        <a
          href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-stone-600 dark:text-slate-300 hover:text-[#1c2b8c] dark:hover:text-[#99acff] transition-colors"
        >
          <span className="font-mono-math font-semibold tracking-tight">CC BY-NC-SA 4.0</span>
          <span aria-hidden="true">·</span>
          <span className="underline underline-offset-2">
            Licencia Creative Commons Atribución-NoComercial-CompartirIgual
          </span>
        </a>
      </div>
    </footer>
  );
}
