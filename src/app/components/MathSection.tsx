import { motion } from "motion/react";
import { Calculator, PieChart, BarChart3, TrendingUp, Percent, Sigma } from "lucide-react";

export function MathSection() {
  const mathConcepts = [
    {
      icon: Percent,
      title: "Porcentagem",
      description: "Cálculo de percentuais para análise de distribuição de respostas e frequências relativas.",
      formula: "(parte ÷ todo) × 100",
      example: "420 de 1247 = 33.7%"
    },
    {
      icon: Calculator,
      title: "Média Aritmética",
      description: "Determinação da média de horas de uso diário para identificar padrões de comportamento.",
      formula: "Σ(xi) ÷ n",
      example: "Média: 4.8 horas/dia"
    },
    {
      icon: Sigma,
      title: "Desvio Padrão",
      description: "Medida de dispersão dos dados para avaliar variabilidade no uso das tecnologias.",
      formula: "σ = √[Σ(xi - μ)² ÷ n]",
      example: "σ = 2.3 horas"
    },
    {
      icon: PieChart,
      title: "Gráficos de Pizza",
      description: "Representação visual de proporções para facilitar a compreensão de dados categóricos.",
      formula: "Ângulo = (valor ÷ total) × 360°",
      example: "42% = 151.2°"
    },
    {
      icon: BarChart3,
      title: "Gráficos de Barras",
      description: "Comparação visual de quantidades entre diferentes categorias ou grupos.",
      formula: "Altura ∝ frequência",
      example: "1º: 4.2h, 2º: 5.1h, 3º: 5.8h"
    },
    {
      icon: TrendingUp,
      title: "Análise de Tendências",
      description: "Identificação de padrões e correlações entre uso de tecnologia e saúde mental.",
      formula: "r = Σ[(xi - x̄)(yi - ȳ)] ÷ √[Σ(xi - x̄)²Σ(yi - ȳ)²]",
      example: "r = 0.78 (forte)"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Matemática Aplicada
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ferramentas e conceitos matemáticos utilizados na análise e interpretação dos dados coletados.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mathConcepts.map((concept, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-white border-2 border-gray-100 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <concept.icon className="w-7 h-7 text-blue-600" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {concept.title}
              </h3>

              <p className="text-gray-600 mb-4 leading-relaxed">
                {concept.description}
              </p>

              <div className="bg-gray-50 rounded-lg p-4 mb-3">
                <div className="text-sm text-gray-500 mb-1">Fórmula:</div>
                <div className="font-mono text-blue-700 font-semibold">
                  {concept.formula}
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                <div className="text-xs text-blue-600 mb-1">Exemplo:</div>
                <div className="text-sm text-blue-900 font-medium">
                  {concept.example}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Statistical methodology */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Metodologia Estatística
          </h3>
          <div className="grid md:grid-cols-2 gap-8 text-white">
            <div>
              <h4 className="text-xl font-bold mb-3 text-blue-100">Coleta de Dados</h4>
              <ul className="space-y-2 text-blue-50">
                <li>• Questionário estruturado com 7 questões</li>
                <li>• Amostra de 1.247 estudantes do ensino médio</li>
                <li>• Dados categóricos e quantitativos</li>
                <li>• Método de amostragem aleatória estratificada</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-3 text-blue-100">Análise de Dados</h4>
              <ul className="space-y-2 text-blue-50">
                <li>• Estatística descritiva (médias, medianas, modas)</li>
                <li>• Análise de frequência e distribuição</li>
                <li>• Correlação entre variáveis</li>
                <li>• Visualização gráfica dos resultados</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Real application example */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gray-50 rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Exemplo de Aplicação Prática
          </h3>
          <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
            <p>
              <span className="font-semibold text-blue-600">Problema:</span> De 1.247 estudantes entrevistados, 525 afirmaram usar redes sociais entre 4 e 6 horas por dia.
            </p>
            <p>
              <span className="font-semibold text-blue-600">Cálculo:</span> Porcentagem = (525 ÷ 1.247) × 100 = 42,1%
            </p>
            <p>
              <span className="font-semibold text-blue-600">Interpretação:</span> Aproximadamente 42% dos estudantes apresentam uso elevado de redes sociais, o que pode indicar necessidade de ações educativas sobre uso consciente da tecnologia.
            </p>
            <p>
              <span className="font-semibold text-blue-600">Significância:</span> Este resultado demonstra como a matemática transforma dados brutos em informações relevantes para políticas públicas e intervenções educacionais.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
