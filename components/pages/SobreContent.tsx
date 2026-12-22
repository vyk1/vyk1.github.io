import Image from "next/image";
import PageShell from "@/components/PageShell";
import Mdx from "@/components/Mdx";
import { getSobreContent, getEducation } from "@/lib/content";
import { getDictionary, type Lang } from "@/lib/i18n";
import styles from "../../app/sobre/page.module.css";

export default function SobreContent({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  const content = getSobreContent(lang);
  const education = getEducation(lang);
  const currentPath = lang === "en" ? "/en/sobre" : "/sobre";

  return (
    <PageShell lang={lang} currentPath={currentPath}>
      <h1 className={styles.title}>{dict.sobrePage.title}</h1>
      <div className={styles.prose}>
        <Mdx source={content} />
      </div>

      <section className={styles.education}>
        <h2 className={styles.sectionTitle}>{dict.sections.formacao}</h2>
        {education.map((item) => (
          <div key={`${item.degree}-${item.school}`} className={styles.educationItem}>
            <div className={styles.degree}>{item.degree}</div>
            <div className={styles.school}>
              {item.school} · {item.startDate} — {item.endDate}
            </div>
          </div>
        ))}
      </section>

      <div className={styles.cvActions}>
        <a
          className={styles.cvButton}
          href={`/cv/victoria-botelho-martins-${lang}-claro.pdf`}
          download
          target="_blank"
          rel="noopener noreferrer"
        >
          {dict.sobrePage.baixarClaro}
        </a>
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
