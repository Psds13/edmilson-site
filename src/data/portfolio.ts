export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  featured: boolean;
  category: string;
  summary: string;
  problem: string;
  objective: string;
  image: string;
  imageFit?: "cover" | "contain";
  techs: string[];
  liveUrl: string;
  githubUrl?: string;
}

export interface SkillItem {
  name: string;
  level: "Prática em projetos" | "Uso em projetos" | "Familiaridade";
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface EducationItem {
  id: string;
  course: string;
  institution: string;
  period: string;
  category: "Formação acadêmica" | "Formação técnica";
  status: "Concluído" | "Em andamento";
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  hours?: string;
  category: "Certificação" | "Curso complementar";
  image: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export const siteProfile = {
  name: "Edmilson Oliveira",
  brand: "Edmilson.dev",
  role: "Desenvolvedor Web",
  location: "São Luís – Maranhão, Brasil",
  shortLocation: "São Luís, Maranhão",
  email: "edmilsondev46@gmail.com",
  whatsappLabel: "Conversar pelo WhatsApp",
  whatsappUrl: "https://wa.me/5598984210555",
  githubUrl: "https://github.com/Psds13",
  linkedinUrl: "https://www.linkedin.com/in/edmilson-oliveira-1aa5b6215/",
  resumePath: "/Edmilson_Oliveira.pdf",
  siteUrl: "https://edmilson-site.vercel.app",
  heroPresentation:
    "Olá, sou Edmilson Oliveira, desenvolvedor web de São Luís, Maranhão. Tenho interesse na criação de aplicações web e no desenvolvimento de soluções digitais. Ao longo da minha trajetória, venho construindo projetos próprios, explorando diferentes tecnologias e aprimorando meus conhecimentos em desenvolvimento. Acredito no aprendizado contínuo e na prática como parte fundamental da evolução profissional.",
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Front-end",
    subtitle: "Construção de interfaces responsivas e aplicações web",
    items: [
      { name: "HTML", level: "Prática em projetos" },
      { name: "CSS", level: "Prática em projetos" },
      { name: "JavaScript", level: "Prática em projetos" },
      { name: "TypeScript", level: "Prática em projetos" },
      { name: "React", level: "Prática em projetos" },
      { name: "Next.js", level: "Prática em projetos" },
      { name: "Tailwind CSS", level: "Prática em projetos" },
    ],
  },
  {
    id: "backend",
    title: "Back-end",
    subtitle: "Desenvolvimento de rotas, APIs e lógica de servidor",
    items: [
      { name: "Node.js", level: "Prática em projetos" },
      { name: "Express.js", level: "Prática em projetos" },
      { name: "Java", level: "Uso em projetos" },
      { name: "Spring Boot", level: "Uso em projetos" },
      { name: "PHP", level: "Familiaridade" },
    ],
  },
  {
    id: "database",
    title: "Banco de dados",
    subtitle: "Modelagem relacional e persistência de dados",
    items: [
      { name: "PostgreSQL", level: "Prática em projetos" },
      { name: "MySQL", level: "Familiaridade" },
    ],
  },
  {
    id: "tools",
    title: "Ferramentas e ambiente",
    subtitle: "Versionamento, integração e ambiente de desenvolvimento",
    items: [
      { name: "Git", level: "Prática em projetos" },
      { name: "GitHub", level: "Prática em projetos" },
      { name: "APIs REST", level: "Prática em projetos" },
      { name: "Docker", level: "Uso em projetos" },
      { name: "Linux", level: "Familiaridade" },
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: 1,
    slug: "borasio",
    title: "Borasiô",
    featured: true,
    category: "Mobilidade urbana",
    summary:
      "Aplicação web de caronas compartilhadas pensada para a realidade da Região Metropolitana de São Luís.",
    problem:
      "Dificuldade de deslocamento entre bairros, campi universitários e terminais, somada ao custo elevado do transporte diário.",
    objective:
      "Conectar motoristas e passageiros em rotas locais e universitárias, oferecendo uma alternativa prática e mais acessível de mobilidade.",
    image: "/projects/borasio-ui.png",
    techs: ["Next.js", "TypeScript", "Tailwind CSS", "Java", "Spring Boot", "PostgreSQL", "Docker"],
    liveUrl: "https://borasio.vercel.app/",
    githubUrl: "https://github.com/nortechInovacao/borasio",
  },
  {
    id: 2,
    slug: "meucarrinho",
    title: "MeuCarrinho",
    featured: true,
    category: "Comparação de preços",
    summary:
      "Aplicação web para comparar preços de produtos entre supermercados e montar listas de compras.",
    problem:
      "A variação de valores entre diferentes supermercados dificulta identificar onde a compra completa fica mais econômica.",
    objective:
      "Permitir a busca de produtos, a comparação de preços entre mercados da região e a organização de listas de compras.",
    image: "/projects/meucarrinho-ui.png",
    techs: ["Node.js", "Express.js", "EJS", "HTML", "CSS", "JavaScript", "PostgreSQL"],
    liveUrl: "https://pi-meu-carrinho.vercel.app/",
    githubUrl: "https://github.com/Psds13/pi-meu-carrinho_",
  },
  {
    id: 3,
    slug: "nortech-inovacao",
    title: "Nortech Inovação",
    featured: true,
    category: "Site institucional",
    summary:
      "Site institucional desenvolvido para apresentar a Nortech Inovação, suas frentes de atuação e catálogo de soluções.",
    problem:
      "Necessidade de estruturar uma vitrine digital clara para apresentar serviços de tecnologia, infraestrutura e canais de atendimento.",
    objective:
      "Reunir informações institucionais, portfólio de soluções e meios de contato em uma interface responsiva e organizada.",
    image: "/projects/nortech-ui.png",
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://nortechsites.vercel.app/",
    githubUrl: "https://github.com/nortechInovacao/nortech_sites",
  },
  {
    id: 4,
    slug: "legacidos",
    title: "Legacidos",
    featured: false,
    category: "Museu digital",
    summary:
      "Museu digital contemplativo dedicado a objetos do cotidiano e tecnologias que marcaram diferentes gerações.",
    problem:
      "Preservar e contextualizar a memória de itens comuns — como disquetes, CDs e cartões telefônicos — que perderam espaço com o tempo.",
    objective:
      "Explorar desenvolvimento Front-end focado em narrativa visual, organização de acervo e microinterações sem depender de back-end.",
    image: "/projects/legacidos-ui.png",
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://legacidos.vercel.app/",
    githubUrl: "https://github.com/Psds13/legacidos",
  },
  {
    id: 5,
    slug: "fluxo-saude",
    title: "Fluxo Saúde",
    featured: false,
    category: "Saúde pública",
    summary:
      "Aplicação web voltada à orientação de cidadãos e organização do fluxo de atendimento na rede pública de saúde.",
    problem:
      "Dificuldade em identificar a unidade adequada (UBS ou UPA) e necessidade de organizar a navegação por perfil de usuário.",
    objective:
      "Oferecer orientação inicial por perfil (cidadão, profissional e gestão) para facilitar a busca por unidades e informações de atendimento.",
    image: "/projects/fluxo-saude-ui.png",
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://fluxo-saude-pi.vercel.app/",
    githubUrl: "https://github.com/nortechInovacao/fluxo-saude",
  },
  {
    id: 6,
    slug: "ensine-sao-luis",
    title: "Ensine São Luís",
    featured: false,
    category: "Educação",
    summary:
      "Plataforma educacional criada para reunir trilhas de estudo, desafios práticos e oportunidades locais em São Luís.",
    problem:
      "Dispersão de informações sobre cursos gratuitos, bolsas, estágios e projetos práticos voltados a estudantes da cidade.",
    objective:
      "Centralizar conteúdos de aprendizagem e oportunidades educacionais em uma interface acessível para quem busca evoluir na prática.",
    image: "/projects/ensine-slz-ui.png",
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://ensine-slz.vercel.app/",
    githubUrl: "https://github.com/nortechInovacao/ensine-slz",
  },
  {
    id: 7,
    slug: "devpulse-ai",
    title: "DevPulse AI",
    featured: false,
    category: "Análise de código",
    summary:
      "Aplicação web que integra análise estática de repositórios GitHub com sugestões assistidas por inteligência artificial.",
    problem:
      "Identificar arquivos extensos, trechos repetidos e pontos de melhoria em commits antes que se acumulem como débito técnico.",
    objective:
      "Integrar a API do GitHub para inspecionar commits e gerar relatórios com apontamentos sobre a qualidade do código.",
    image: "/projects/devpulse-ui.png",
    techs: ["Python", "FastAPI", "Jinja2", "PostgreSQL", "GitHub API", "OpenAI API"],
    liveUrl: "https://devpulse-ai-ts9p.onrender.com/",
    githubUrl: "https://github.com/Psds13/devpulse-ai",
  },
  {
    id: 8,
    slug: "maranhao-guia-essencial",
    title: "Maranhão Guia Essencial",
    featured: false,
    category: "Turismo e cultura",
    summary:
      "Guia digital sobre o Maranhão com referências de destinos turísticos, cultura local, gastronomia e roteiros.",
    problem:
      "Falta de um guia único e direto que reúna destinos, cultura e opções de passeio pelo estado em um formato web acessível.",
    objective:
      "Apresentar roteiros e informações turísticas sobre o Maranhão por meio de uma interface web interativa.",
    image: "/projects/seu_guia.png",
    techs: ["React", "TypeScript", "Tailwind CSS", "Lovable"],
    liveUrl: "https://maranhao-magic-route.lovable.app/",
    githubUrl: "https://github.com/Psds13/maranh-o-o-guia-essencial",
  },
];

export const educationTimeline: EducationItem[] = [
  {
    id: "senac-tec-internet",
    course: "Técnico em Informática para Internet",
    institution: "SENAC MA",
    period: "Jan 2025 – Fev 2026",
    category: "Formação técnica",
    status: "Concluído",
  },
  {
    id: "estacio-esp",
    course: "Especialização em Desenvolvimento Full Stack",
    institution: "Estácio",
    period: "Jan 2025 – Dez 2025",
    category: "Formação acadêmica",
    status: "Concluído",
  },
  {
    id: "laboro-ads",
    course: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    institution: "Faculdade Laboro",
    period: "Jan 2022 – Dez 2024",
    category: "Formação acadêmica",
    status: "Concluído",
  },
  {
    id: "pitagoras-cc",
    course: "Graduação em Ciência da Computação",
    institution: "Faculdade Pitágoras",
    period: "Fev 2018 – Dez 2021",
    category: "Formação acadêmica",
    status: "Concluído",
  },
  {
    id: "senai-tec-info",
    course: "Técnico em Informática",
    institution: "SENAI MA",
    period: "Fev 2016 – Out 2017",
    category: "Formação técnica",
    status: "Concluído",
  },
];

// Mantém apenas certificados públicos sem exposição de dados pessoais.
// Para adicionar novas certificações concluídas no futuro, basta incluir um novo objeto neste array.
export const certificationsData: CertificationItem[] = [
  {
    id: "incode-modulo-formacao",
    title: "Módulo Formação",
    issuer: "Incode Tech School",
    year: "2025",
    hours: "46h",
    category: "Certificação",
    image: "/certificates/certificado modulo 1.jpg",
  },
  {
    id: "senac-programador-sistemas",
    title: "Programador de Sistemas",
    issuer: "SENAC",
    year: "2024",
    hours: "200h",
    category: "Certificação",
    image: "/certificates/Programador de Sistemas.png",
  },
  {
    id: "oxygeni-vibecoding",
    title: "Machine Learning Explorer — Trilha Vibecoding",
    issuer: "Academ.IA CEUMA · Oxygeni HUB",
    year: "2026",
    hours: "16h",
    category: "Certificação",
    image: "/certificates/Vibecoding.png",
  },
  {
    id: "oxygeni-modelos-ia",
    title: "Desenvolvimento de modelos de IA",
    issuer: "Academ.IA CEUMA · Oxygeni HUB",
    year: "2026",
    hours: "16h",
    category: "Certificação",
    image: "/certificates/Certificado Modelos de IA.png",
  },
  {
    id: "senac-metodologias-ageis",
    title: "Gestão Ágil de Projetos com Scrum e Kanban",
    issuer: "SENAC",
    year: "2025",
    hours: "12h",
    category: "Curso complementar",
    image: "/certificates/Metodologias ágeis.png",
  },
  {
    id: "recode-frontend",
    title: "Front-End",
    issuer: "Recode",
    year: "2024",
    hours: "25h",
    category: "Curso complementar",
    image: "/certificates/Front-End Recode.png",
  },
  {
    id: "pitagoras-php-mysql",
    title: "Desenvolvimento Web com PHP e Banco de Dados MySQL",
    issuer: "Faculdade Pitágoras — São Luís",
    year: "2019",
    hours: "10h",
    category: "Curso complementar",
    image: "/certificates/Certificado PHP com Banco de Dados.png",
  },
];

export const languagesData: LanguageItem[] = [
  { name: "Português", level: "Nativo" },
  { name: "Inglês", level: "Básico" },
];
