// Gera os PDFs do currículo (PT e EN) a partir dos mesmos dados de content/.
// Roda manualmente via `npm run generate:cv` — não faz parte do build automático
// (mesmo padrão do script de OG image do projeto anterior). Reexecute sempre
// que experience/projects/skills mudarem.
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as React from "react";
import { Document, Page, Text, View, StyleSheet, Link, renderToFile } from "@react-pdf/renderer";
import { getAllExperience, getCvProjects, getSkillGroups, getEducation } from "../lib/content";
import { formatDateRange } from "../lib/format";
import { getDictionary, type Lang } from "../lib/i18n";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

type Theme = {
  background: string;
  text: string;
  textSecondary: string;
  textBody: string;
  border: string;
  accent: string;
};

// A variante clara existe pra impressão: fundo preto em A4 sai pesado e come
// toner, e boa parte dos recrutadores ainda imprime. Mesmos dados, mesma
// estrutura — só as cores mudam.
const temas: Record<"escuro" | "claro", Theme> = {
  escuro: {
    background: "#0A0A0A",
    text: "#F5F5F0",
    textSecondary: "#8A8A85",
    textBody: "#C9C9C4",
    border: "#2A2A2A",
    accent: "#B5502F",
  },
  claro: {
    background: "#FFFFFF",
    text: "#1A1A18",
    textSecondary: "#6A6A66",
    textBody: "#3A3A38",
    border: "#DEDED9",
    accent: "#9C4226",
  },
};

export type ThemeName = keyof typeof temas;

const criarEstilos = (brasa: Theme) =>
  StyleSheet.create({
    page: {
      backgroundColor: brasa.background,
      color: brasa.text,
      padding: 40,
      fontSize: 10,
      fontFamily: "Helvetica",
    },
    eyebrow: {
      fontSize: 9,
      color: brasa.accent,
      letterSpacing: 2,
      marginBottom: 6,
      textTransform: "uppercase",
    },
    name: {
      fontSize: 22,
      fontFamily: "Helvetica-Bold",
      marginBottom: 4,
    },
    role: {
      fontSize: 11,
      color: brasa.textSecondary,
      marginBottom: 4,
    },
    links: {
      flexDirection: "row",
      gap: 12,
      marginBottom: 20,
    },
    link: {
      fontSize: 9,
      color: brasa.accent,
      textDecoration: "none",
    },
    sectionTitle: {
      fontSize: 13,
      fontFamily: "Helvetica-Bold",
      marginTop: 18,
      marginBottom: 8,
      borderBottom: `1px solid ${brasa.border}`,
      paddingBottom: 4,
    },
    itemTitle: {
      fontSize: 11,
      fontFamily: "Helvetica-Bold",
      marginBottom: 2,
    },
    itemSubtitle: {
      fontSize: 9.5,
      color: brasa.textSecondary,
      marginBottom: 4,
    },
    itemBody: {
      fontSize: 10,
      color: brasa.textBody,
      marginBottom: 8,
      lineHeight: 1.5,
    },
    skillGroup: {
      flexDirection: "row",
      marginBottom: 5,
    },
    skillGroupLabel: {
      fontSize: 10,
      fontFamily: "Helvetica-Bold",
      width: 146,
      paddingRight: 8,
      paddingTop: 2,
    },
    skillGroupItems: {
      fontSize: 10,
      color: brasa.textBody,
      flex: 1,
      paddingTop: 2,
      lineHeight: 1.4,
    },
    projectStack: {
      fontSize: 9,
      color: brasa.textSecondary,
      marginBottom: 3,
    },
    educationItem: {
      marginBottom: 6,
    },
    projectLink: {
      fontSize: 9,
      color: brasa.accent,
      textDecoration: "none",
      marginBottom: 8,
    },
  });

const PDF_SAFE: Record<string, string> = {
  "\u2192": "->",
  "\u2190": "<-",
  "\u21d2": "=>",
  "\u2022": "-",
  "\u2713": "v",
};

// As fontes padrao do react-pdf (Helvetica) cobrem WinAnsi. Qualquer caractere
// fora disso sai como lixo no PDF — foi o que aconteceu com a seta de
// "palavra -> dica" na descricao do CrossForge.
const pdfSafe = (text: string) =>
  text.replace(/[\u2190\u2192\u21d2\u2022\u2713]/g, (char) => PDF_SAFE[char] ?? char);

// No PDF o link precisa ser legível impresso, não só clicável: mostra o
// endereço sem protocolo nem barra final. Projetos sem repositório público
// (SAAS, por exemplo) caem pro link do sistema no ar.
const displayUrl = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

function CvDocument({ lang, tema }: { lang: Lang; tema: ThemeName }) {
  const styles = criarEstilos(temas[tema]);
  const dict = getDictionary(lang);
  const experience = getAllExperience(lang);
  const projects = getCvProjects(lang);
  const skillGroups = getSkillGroups(lang);
  const education = getEducation(lang);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.eyebrow}>{dict.hero.eyebrow}</Text>
        <Text style={styles.name}>Victoria Botelho Martins</Text>
        <Text style={styles.role}>{dict.hero.role}</Text>
        <View style={styles.links}>
          <Link style={styles.link} src="https://github.com/vyk1">
            github.com/vyk1
          </Link>
          <Link style={styles.link} src="https://www.linkedin.com/in/vyk1">
            linkedin.com/in/vyk1
          </Link>
          <Link style={styles.link} src="http://lattes.cnpq.br/6294297168242307">
            Lattes
          </Link>
        </View>

        <Text style={styles.sectionTitle}>{dict.sections.experiencia}</Text>
        {experience.map((item) => (
          <View key={item.slug} wrap={false}>
            <Text style={styles.itemTitle}>
              {item.role} — {item.company}
            </Text>
            <Text style={styles.itemSubtitle}>{formatDateRange(item.startDate, item.endDate)}</Text>
            {item.highlights.map((highlight) => (
              <Text key={highlight} style={styles.itemBody}>
                • {pdfSafe(highlight)}
              </Text>
            ))}
          </View>
        ))}

        <Text style={styles.sectionTitle}>{dict.sections.skills}</Text>
        {skillGroups.map((group) => (
          <View key={group.label} style={styles.skillGroup} wrap={false}>
            <Text style={styles.skillGroupLabel}>{group.label}</Text>
            <Text style={styles.skillGroupItems}>{group.items.join(" · ")}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>{dict.sections.projetosCv}</Text>
        {projects.map((project) => (
          <View key={project.slug} wrap={false}>
            <Text style={styles.itemTitle}>{project.title}</Text>
            <Text style={styles.itemBody}>{pdfSafe(project.description)}</Text>
            {project.stack.length > 0 && (
              <Text style={styles.projectStack}>{project.stack.join(" · ")}</Text>
            )}
            {(project.repoUrl || project.liveUrl) && (
              <Link style={styles.projectLink} src={(project.repoUrl ?? project.liveUrl) as string}>
                {displayUrl((project.repoUrl ?? project.liveUrl) as string)}
              </Link>
            )}
          </View>
        ))}

        <Text style={styles.sectionTitle}>{dict.sections.formacao}</Text>
        {education.map((item) => (
          <View key={`${item.degree}-${item.school}`} style={styles.educationItem} wrap={false}>
            <Text style={styles.itemTitle}>{item.degree}</Text>
            <Text style={styles.itemSubtitle}>
              {item.school} · {formatDateRange(item.startDate, item.endDate)}
            </Text>
          </View>
        ))}
      </Page>
    </Document>
  );
}

async function main() {
  const outDir = path.join(__dirname, "..", "public", "cv");

  // O tema escuro mantém o nome de arquivo original (é o que o Header linka);
  // o claro ganha o sufixo -claro.
  for (const lang of ["pt", "en"] as const) {
    for (const tema of ["escuro", "claro"] as const) {
      const sufixo = tema === "claro" ? "-claro" : "";
      const outputPath = path.join(outDir, `victoria-botelho-martins-${lang}${sufixo}.pdf`);
      await renderToFile(<CvDocument lang={lang} tema={tema} />, outputPath);
      console.log(`CV (${lang}, ${tema}) gerado em ${outputPath}`);
    }
  }
}

main();
