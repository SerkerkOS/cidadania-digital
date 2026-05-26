export const PROJECT_INFO = {
  title: "Tecnologias Digitais e Participação Cidadã no Ceará",
  subtitle: "Análise matemática e estatística sobre o impacto das redes sociais entre jovens do ensino médio.",
  event: "Ceará Científico - Área de Matemática",
  year: 2026,
  category: "Ensino Médio",
  modality: "Pesquisa Científica",
  location: "Ceará, Brasil",
  email: "contato@projeto.ce.br",
  phone: "(85) 9999-9999",
  mainGoal: "Investigar o impacto das tecnologias digitais na participação cidadã entre estudantes do ensino médio no Ceará, utilizando análise estatística, gráficos e interpretação matemática dos dados coletados."
} as const;

export const NAV_LINKS = [
  { name: "Início", href: "#" },
  { name: "Sobre", href: "#about" },
  { name: "Questionário", href: "#questionnaire" },
  { name: "Dashboard", href: "#dashboard" }
] as const;

export const SURVEY_INFO = {
  totalParticipants: 1247,
  totalCities: 7,
  stateAverageHours: 4.8,
  questionsCount: 7,
  sampleMethod: "Amostragem aleatória estratificada",
  dataTypes: ["Categóricos", "Quantitativos"],
  analysisMethods: [
    "Estatística descritiva (médias, medianas, modas)",
    "Análise de frequência e distribuição",
    "Correlação entre variáveis",
    "Visualização gráfica dos resultados"
  ]
} as const;

export const HERO_STATS = {
  participants: 1247,
  averageHoursPerDay: 4.8,
  dailyUsage: "73%",
  engagement: "89%",
  researchProgress: "67%"
} as const;

export const DASHBOARD_STATS = {
  totalParticipants: "1.247",
  averageHoursPerDay: "4.8h",
  excessiveUse: "60%",
  monthlyGrowth: "+12%"
} as const;

export const KEY_FINDINGS = [
  { value: "60%", description: "dos estudantes usam mais de 4 horas por dia" },
  { value: "70%", description: "relatam impacto na saúde mental" },
  { value: "5.8h", description: "média de uso entre alunos do 3º ano" }
] as const;

export const CITIES = [
  { name: "Fortaleza", participants: 487, averageHours: 5.2, percentage: 68, position: { x: "75%", y: "30%" } },
  { name: "Sobral", participants: 156, averageHours: 4.8, percentage: 62, position: { x: "25%", y: "15%" } },
  { name: "Juazeiro do Norte", participants: 198, averageHours: 4.5, percentage: 58, position: { x: "60%", y: "85%" } },
  { name: "Crato", participants: 142, averageHours: 4.3, percentage: 55, position: { x: "65%", y: "88%" } },
  { name: "Maracanaú", participants: 98, averageHours: 5.0, percentage: 65, position: { x: "72%", y: "35%" } },
  { name: "Caucaia", participants: 87, averageHours: 4.9, percentage: 64, position: { x: "68%", y: "28%" } },
  { name: "Itapipoca", participants: 79, averageHours: 4.6, percentage: 60, position: { x: "50%", y: "25%" } }
] as const;

export const CHART_COLORS = ["#2563EB", "#1E40AF", "#60A5FA", "#3B82F6", "#DBEAFE"] as const;

export const USAGE_DATA = [
  { name: "Menos de 1h", value: 12, students: 150 },
  { name: "1-3 horas", value: 28, students: 350 },
  { name: "4-6 horas", value: 42, students: 525 },
  { name: "Mais de 6h", value: 18, students: 222 }
] as const;

export const GRADE_COMPARISON = [
  { grade: "1º Ano", average: 4.2, participants: 420 },
  { grade: "2º Ano", average: 5.1, participants: 445 },
  { grade: "3º Ano", average: 5.8, participants: 382 }
] as const;

export const MENTAL_HEALTH_DATA = [
  { impact: "Não influencia", percentage: 8 },
  { impact: "Influencia pouco", percentage: 22 },
  { impact: "Influencia bastante", percentage: 48 },
  { impact: "Muito negativo", percentage: 22 }
] as const;

export const WEEKLY_USAGE = [
  { day: "Seg", hours: 4.5 },
  { day: "Ter", hours: 4.2 },
  { day: "Qua", hours: 4.8 },
  { day: "Qui", hours: 5.1 },
  { day: "Sex", hours: 6.2 },
  { day: "Sáb", hours: 7.8 },
  { day: "Dom", hours: 7.3 }
] as const;

export const OBJECTIVES = [
  {
    icon: "Users",
    title: "Uso das Redes Sociais",
    description: "Analisar como os jovens utilizam as redes sociais e plataformas digitais no seu cotidiano."
  },
  {
    icon: "BarChart2",
    title: "Participação Social",
    description: "Identificar o uso da internet para participação social e exercício da cidadania digital."
  },
  {
    icon: "Target",
    title: "Análise Comparativa",
    description: "Comparar respostas entre alunos do 1º, 2º e 3º ano do ensino médio."
  },
  {
    icon: "Shield",
    title: "Benefícios e Riscos",
    description: "Compreender benefícios e riscos das tecnologias digitais para os jovens."
  },
  {
    icon: "Heart",
    title: "Saúde Mental",
    description: "Investigar o impacto das redes sociais na saúde mental e bem-estar dos estudantes."
  },
  {
    icon: "Lightbulb",
    title: "Conscientização",
    description: "Incentivar a conscientização sobre cidadania digital e uso responsável da tecnologia."
  }
] as const;

export const QUESTIONS = [
  {
    question: "Quanto tempo você passa por dia nas redes sociais?",
    options: ["Menos de 1 hora", "Entre 1 e 3 horas", "Entre 4 e 6 horas", "Mais de 6 horas"]
  },
  {
    question: "Qual é o principal motivo do seu uso da internet?",
    options: ["Estudos", "Redes sociais", "Jogos", "Vídeos e entretenimento"]
  },
  {
    question: "Você acredita que as redes sociais influenciam sua saúde mental?",
    options: ["Não influenciam", "Influenciam pouco", "Influenciam bastante", "Influenciam muito negativamente"]
  },
  {
    question: "Você já deixou de dormir ou estudar para usar o celular?",
    options: ["Nunca", "Poucas vezes", "Frequentemente", "Quase todos os dias"]
  },
  {
    question: "Você costuma verificar se uma informação é verdadeira antes de compartilhar?",
    options: ["Sempre", "Às vezes", "Raramente", "Nunca"]
  },
  {
    question: "Você utiliza a internet para participar de debates ou causas sociais?",
    options: ["Frequentemente", "Às vezes", "Raramente", "Nunca"]
  },
  {
    question: "Como você define sua relação com as redes sociais?",
    options: ["Saudável", "Moderada", "Excessiva", "Dependente"]
  }
] as const;

export const BADGES = [
  { icon: "Trophy", title: "Cidadão Digital", description: "Complete o questionário e contribua para a pesquisa", points: 100, color: "from-yellow-400 to-yellow-600", unlocked: true },
  { icon: "BookOpen", title: "Especialista em Dados", description: "Explore todas as seções do dashboard matemático", points: 150, color: "from-blue-400 to-blue-600", unlocked: true },
  { icon: "Shield", title: "Detector de Fake News", description: "Aprenda sobre verificação de informações", points: 200, color: "from-green-400 to-green-600", unlocked: false },
  { icon: "Star", title: "Influenciador Consciente", description: "Compartilhe o projeto com 5 amigos", points: 250, color: "from-purple-400 to-purple-600", unlocked: false },
  { icon: "Zap", title: "Matemático Digital", description: "Compreenda todas as análises estatísticas", points: 300, color: "from-red-400 to-red-600", unlocked: false },
  { icon: "Target", title: "Uso Consciente", description: "Complete o simulador de tempo de tela", points: 180, color: "from-indigo-400 to-indigo-600", unlocked: true }
] as const;

export const USER_STATS = {
  totalPoints: 430,
  level: 3,
  badgesUnlocked: 3,
  rank: 127
} as const;

export const LEADERBOARD = [
  { name: "Maria Silva", points: 850, level: 5, rank: 1 },
  { name: "João Santos", points: 720, level: 4, rank: 2 },
  { name: "Ana Costa", points: 690, level: 4, rank: 3 },
  { name: "Você", points: 430, level: 3, rank: 127, highlight: true }
] as const;

export const MATH_CONCEPTS = [
  {
    icon: "Percent",
    title: "Porcentagem",
    description: "Cálculo de percentuais para análise de distribuição de respostas e frequências relativas.",
    formula: "(parte ÷ todo) × 100",
    example: "420 de 1247 = 33.7%"
  },
  {
    icon: "Calculator",
    title: "Média Aritmética",
    description: "Determinação da média de horas de uso diário para identificar padrões de comportamento.",
    formula: "Σ(xi) ÷ n",
    example: "Média: 4.8 horas/dia"
  },
  {
    icon: "Sigma",
    title: "Desvio Padrão",
    description: "Medida de dispersão dos dados para avaliar variabilidade no uso das tecnologias.",
    formula: "σ = √[Σ(xi - μ)² ÷ n]",
    example: "σ = 2.3 horas"
  },
  {
    icon: "PieChart",
    title: "Gráficos de Pizza",
    description: "Representação visual de proporções para facilitar a compreensão de dados categóricos.",
    formula: "Ângulo = (valor ÷ total) × 360°",
    example: "42% = 151.2°"
  },
  {
    icon: "BarChart3",
    title: "Gráficos de Barras",
    description: "Comparação visual de quantidades entre diferentes categorias ou grupos.",
    formula: "Altura ∝ frequência",
    example: "1º: 4.2h, 2º: 5.1h, 3º: 5.8h"
  },
  {
    icon: "TrendingUp",
    title: "Análise de Tendências",
    description: "Identificação de padrões e correlações entre uso de tecnologia e saúde mental.",
    formula: "r = Σ[(xi - x̄)(yi - ȳ)] ÷ √[Σ(xi - x̄)²Σ(yi - ȳ)²]",
    example: "r = 0.78 (forte)"
  }
] as const;

export const MATH_EXAMPLE = {
  problem: "De 1.247 estudantes entrevistados, 525 afirmaram usar redes sociais entre 4 e 6 horas por dia.",
  calculation: "Porcentagem = (525 ÷ 1.247) × 100 = 42,1%",
  interpretation: "Aproximadamente 42% dos estudantes apresentam uso elevado de redes sociais, o que pode indicar necessidade de ações educativas sobre uso consciente da tecnologia.",
  significance: "Este resultado demonstra como a matemática transforma dados brutos em informações relevantes para políticas públicas e intervenções educacionais."
} as const;

export const SCREEN_TIME_THRESHOLDS = [
  { maxHours: 2, level: "moderate", label: "Uso moderado", color: "green" },
  { maxHours: 4, level: "elevated", label: "Uso elevado", color: "yellow" },
  { maxHours: 6, level: "excessive", label: "Uso excessivo", color: "orange" },
  { maxHours: Infinity, level: "very_excessive", label: "Uso muito excessivo", color: "red" }
] as const;

export const SCREEN_TIME_ALTERNATIVES = [
  { description: "Ler livros por ano", formula: (h: number) => Math.round(h * 30 * 2) },
  { description: "Aprender novas habilidades profissionais", formula: () => "3-4" },
  { description: "Praticar exercícios por horas mensais", formula: (h: number) => h * 30 },
  { description: "Dedicar dias inteiros para projetos pessoais", formula: (h: number) => Math.round((h * 365) / 24 * 10) / 10 }
] as const;
