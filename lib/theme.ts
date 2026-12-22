"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "theme";

const lerTemaDoDom = (): Theme =>
  typeof document !== "undefined" && document.documentElement.dataset.theme === "light"
    ? "light"
    : "dark";

// Os assinantes são o ThemeToggle e o CvDownloadLink: ambos precisam reagir à
// mesma troca, e podem estar em pontos distantes da árvore (header e /sobre).
// Um store minúsculo evita ter que embrulhar o site num Context Provider — que
// obrigaria o layout inteiro a virar client component.
const assinantes = new Set<() => void>();

const subscribe = (callback: () => void) => {
  assinantes.add(callback);
  return () => {
    assinantes.delete(callback);
  };
};

export function aplicarTema(theme: Theme) {
  // No escuro o atributo é removido, não zerado: `data-theme=""` ficaria
  // pendurado no <html> sem significado nenhum.
  if (theme === "light") {
    document.documentElement.dataset.theme = "light";
  } else {
    delete document.documentElement.dataset.theme;
  }
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // modo privativo / storage bloqueado: o tema vale só nesta página
  }
  assinantes.forEach((callback) => callback());
}

/**
 * Durante o SSR/export não existe DOM, e o HTML estático sai sempre no tema
 * escuro — por isso o snapshot do servidor é fixo em "dark". O valor real
 * chega na hidratação, junto com `montado`, para o render inicial do cliente
 * bater com o HTML e não disparar erro de hidratação.
 */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, lerTemaDoDom, () => "dark" as Theme);
  const [montado, setMontado] = useState(false);

  useEffect(() => setMontado(true), []);

  return {
    theme,
    montado,
    alternar: () => aplicarTema(theme === "light" ? "dark" : "light"),
  };
}
