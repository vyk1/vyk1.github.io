import Image from "next/image";
import PageShell from "@/components/PageShell";
import Mdx from "@/components/Mdx";
import { getSobreContent } from "@/lib/content";
import { getDictionary, type Lang } from "@/lib/i18n";
import styles from "../../app/sobre/page.module.css";

export default function SobreContent({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  const content = getSobreContent(lang);
  const currentPath = lang === "en" ? "/en/sobre" : "/sobre";

  return (
    <PageShell lang={lang} currentPath={currentPath}>
      <h1 className={styles.title}>{dict.sobrePage.title}</h1>
      <div className={styles.prose}>
        <Mdx source={content} />
      </div>

      <section className={styles.bottom}>
        <div className={styles.bottomImage}>
          <Image src="/images/fur-on-canvas.jpg" alt="Dalila, Estelar, Freya e Tinininha" fill />
        </div>
        <p className={styles.bottomCaption}>Dalila (w), Estelar (g), Freya (b) and Tinininha (bw) - Fur on Canvas, 2026</p>
      </section>
    </PageShell>
  );
}
