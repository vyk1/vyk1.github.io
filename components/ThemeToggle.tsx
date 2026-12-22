"use client";

import { useTheme } from "@/lib/theme";
import { getDictionary, type Lang } from "@/lib/i18n";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  const { theme, montado, alternar } = useTheme();
  const claro = theme === "light";

  return (
    // `role="switch"` + <button> de verdade: teclado (Enter/Espaço) e leitores
    // de tela funcionam sem código extra. O aria-label descreve a AÇÃO, não o
    // estado, que já vai no aria-checked.
    <button
      type="button"
      role="switch"
      aria-checked={claro}
      aria-label={claro ? dict.nav.temaEscuro : dict.nav.temaClaro}
      title={claro ? dict.nav.temaEscuro : dict.nav.temaClaro}
      onClick={alternar}
      className={styles.track}
      data-claro={claro || undefined}
      // Antes da hidratação o clique não teria efeito; desabilitar evita o
      // botão parecer quebrado nesse intervalo de milissegundos.
      disabled={!montado}
    >
      <span className={styles.thumb}>
        <svg viewBox="0 0 24 24" width={11} height={11} aria-hidden="true">
          {claro ? (
            <>
              <circle cx="12" cy="12" r="5" fill="currentColor" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angulo) => (
                <rect
                  key={angulo}
                  x="11.2"
                  y="0.5"
                  width="1.6"
                  height="3.6"
                  rx="0.8"
                  fill="currentColor"
                  transform={`rotate(${angulo} 12 12)`}
                />
              ))}
            </>
          ) : (
            <path
              d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"
              fill="currentColor"
            />
          )}
        </svg>
      </span>
    </button>
  );
}
