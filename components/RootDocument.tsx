import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "../app/globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// O site é export estático (`output: "export"`), então o HTML sai sempre no
// tema padrão — não há servidor pra decidir. Se o tema escolhido só fosse
// aplicado depois da hidratação, quem usa o claro veria uma piscada escura a
// cada navegação. Este script roda antes da primeira pintura.
const APLICAR_TEMA = `try{if(localStorage.getItem('theme')==='light'){document.documentElement.dataset.theme='light'}}catch(e){}`;

// O <html> de cada idioma. As rotas em português e em inglês têm layouts raiz
// separados (app/(pt) e app/(en)) justamente para que o atributo lang seja o
// certo em cada uma; tudo o que elas têm em comum mora aqui.
export default function RootDocument({
  lang,
  children,
}: Readonly<{ lang: string; children: React.ReactNode }>) {
  return (
    <html
      lang={lang}
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: APLICAR_TEMA }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
