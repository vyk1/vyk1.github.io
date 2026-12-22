import PageShell from "@/components/PageShell";
import Hero from "@/components/Hero";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import { getDictionary, type Lang } from "@/lib/i18n";
import { getAllExperience } from "@/lib/content";
import styles from "../../app/page.module.css";

export default async function HomeContent({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  const currentPath = lang === "en" ? "/en" : "/";

  const experience = getAllExperience(lang);

  return (
    <PageShell lang={lang} currentPath={currentPath}>
      <Hero lang={lang} />
      <section id="experiencia" className={styles.section}>
        <h2 className={styles.sectionTitle}>{dict.sections.experiencia}</h2>
        <ExperienceTimeline items={experience} />
      </section>
    </PageShell>
  );
}
