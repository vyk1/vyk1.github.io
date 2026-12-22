export type Lang = "pt" | "en";

export const LANGS: Lang[] = ["pt", "en"];

type Dictionary = {
  nav: {
    sobre: string;
    projetos: string;
    experiencia: string;
    posts: string;
    downloadPdf: string;
    temaClaro: string;
    temaEscuro: string;
    inicio: string;
  };
  hero: {
    eyebrow: string;
    role: string;
    desc: string;
    verProjetos: string;
    stats: { value: string; label: string }[];
  };
  sections: {
    sobre: string;
    skills: string;
    projetosDestaque: string;
    experiencia: string;
    projetosCv: string;
    formacao: string;
    publicacoes: string;
    verTodos: string;
  };
  projetosPage: {
    title: string;
    todos: string;
    repo: string;
    live: string;
  };
  blogPage: {
    title: string;
  };
  sobrePage: {
    title: string;
    fotoAlt: string;
  };
  projectDetail: {
    repo: string;
    live: string;
  };
};

export const dictionaries: Record<Lang, Dictionary> = {
  pt: {
    nav: {
      sobre: "Sobre",
      projetos: "Projetos",
      experiencia: "Experiência",
      posts: "Posts",
      downloadPdf: "Baixar PDF",
      temaClaro: "Mudar para o tema claro",
      temaEscuro: "Mudar para o tema escuro",
      inicio: "Victoria Botelho Martins - Início",
    },
    hero: {
      eyebrow: "Backend Engineer",
      role: "Java · AWS · Automação de processos · Sistemas distribuídos",
      desc: "Motores de conciliação financeira que eliminam trabalho manual em escala — e baixo em Drop C pra desligar a cabeça depois do expediente.",
      verProjetos: "Ver projetos",
      stats: [
        { value: "19k+", label: "inconsistências/mês processadas" },
        { value: "R$3M", label: "em correções desde o deploy" },
        { value: "15", label: "processos automatizados e publicados (CGE/SC)" },
      ],
    },
    sections: {
      sobre: "Sobre",
      skills: "Skills",
      projetosDestaque: "Projetos em destaque",
      experiencia: "Experiência",
      projetosCv: "Alguns projetos",
      formacao: "Formação",
      publicacoes: "Publicações",
      verTodos: "Ver todos os projetos →",
    },
    projetosPage: { title: "Projetos", todos: "todos", repo: "repo →", live: "live →" },
    blogPage: { title: "Posts" },
    sobrePage: {
      title: "Sobre",
      fotoAlt: "Dalila, Estelar, Freya e Tinininha",
    },
    projectDetail: { repo: "Repositório →", live: "Ver no ar →" },
  },
  en: {
    nav: {
      sobre: "About",
      projetos: "Projects",
      experiencia: "Experience",
      posts: "Posts",
      downloadPdf: "Download PDF",
      temaClaro: "Switch to light theme",
      temaEscuro: "Switch to dark theme",
      inicio: "Victoria Botelho Martins - Home",
    },
    hero: {
      eyebrow: "Backend Engineer",
      role: "Java · AWS · Process automation · Distributed systems",
      desc: "Financial reconciliation engines that remove manual work at scale — and low Drop C bass to switch my brain off after hours.",
      verProjetos: "See projects",
      stats: [
        { value: "19k+", label: "inconsistencies/month processed" },
        { value: "R$3M", label: "in corrections since deployment" },
        { value: "15", label: "automated and published processes (CGE/SC)" },
      ],
    },
    sections: {
      sobre: "About",
      skills: "Skills",
      projetosDestaque: "Featured projects",
      experiencia: "Experience",
      projetosCv: "Selected projects",
      formacao: "Education",
      publicacoes: "Publications",
      verTodos: "See all projects →",
    },
    projetosPage: { title: "Projects", todos: "all", repo: "repo →", live: "live →" },
    blogPage: { title: "Posts" },
    sobrePage: {
      title: "About",
      fotoAlt: "Dalila, Estelar, Freya and Tinininha",
    },
    projectDetail: { repo: "Repository →", live: "Live site →" },
  },
};

export const getDictionary = (lang: Lang) => dictionaries[lang];

// Constrói o href pro par PT/EN de uma mesma rota — usado no toggle do header.
export const localizedPath = (path: string, lang: Lang): string => {
  const withoutLangPrefix = path.replace(/^\/en/, "") || "/";
  if (lang === "pt") return withoutLangPrefix;
  return `/en${withoutLangPrefix === "/" ? "" : withoutLangPrefix}`;
};
