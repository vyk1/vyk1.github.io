"use client";

import { useTheme } from "@/lib/theme";
import type { Lang } from "@/lib/i18n";

type CvDownloadLinkProps = {
  lang: Lang;
  children: React.ReactNode;
  className?: string;
};

/**
 * O PDF baixado acompanha o tema do site: claro no claro, escuro no escuro —
 * uma regra só, em vez de dois links concorrentes.
 *
 * Antes da hidratação o tema real ainda não é conhecido, então o href aponta
 * pro escuro (o padrão) e corrige sozinho logo em seguida. Como o arquivo só é
 * buscado no clique, não há download errado no caminho.
 */
export default function CvDownloadLink({ lang, children, className }: CvDownloadLinkProps) {
  const { theme, montado } = useTheme();
  const sufixo = montado && theme === "light" ? "-claro" : "";

  return (
    // iOS Safari ignora o atributo `download` em PDFs e abre o viewer nativo
    // por cima da página inteira — target="_blank" garante que isso acontece
    // numa aba nova, sem perder o site (nav incluído).
    <a
      href={`/cv/victoria-botelho-martins-${lang}${sufixo}.pdf`}
      download
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
