import { motion } from "motion/react";
import { Target, Users, BarChart2, Heart, Shield, Lightbulb } from "lucide-react";

export function About() {
  const objectives = [
    {
      icon: Users,
      title: "Uso das Redes Sociais",
      description: "Analisar como os jovens utilizam as redes sociais e plataformas digitais no seu cotidiano."
    },
    {
      icon: BarChart2,
      title: "Participação Social",
      description: "Identificar o uso da internet para participação social e exercício da cidadania digital."
    },
    {
      icon: Target,
      title: "Análise Comparativa",
      description: "Comparar respostas entre alunos do 1º, 2º e 3º ano do ensino médio."
    },
    {
      icon: Shield,
      title: "Benefícios e Riscos",
      description: "Compreender benefícios e riscos das tecnologias digitais para os jovens."
    },
    {
      icon: Heart,
      title: "Saúde Mental",
      description: "Investigar o impacto das redes sociais na saúde mental e bem-estar dos estudantes."
    },
    {
      icon: Lightbulb,
      title: "Conscientização",
      description: "Incentivar a conscientização sobre cidadania digital e uso responsável da tecnologia."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Sobre o Projeto
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Um estudo matemático e estatístico sobre a influência das tecnologias digitais na vida dos jovens cearenses.
          </p>
        </motion.div>

        {/* Objetivo Geral */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 mb-12 shadow-xl"
        >
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-white/20 p-3 rounded-lg">
              <Target className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Objetivo Geral
              </h3>
              <p className="text-lg text-blue-50 leading-relaxed">
                Investigar o impacto das tecnologias digitais na participação cidadã entre estudantes do ensino médio no Ceará, utilizando análise estatística, gráficos e interpretação matemática dos dados coletados.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Objetivos Específicos */}
        <div className="mb-12">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-gray-900 mb-8 text-center"
          >
            Objetivos Específicos
          </motion.h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((objective, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="bg-white border-2 border-gray-100 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <objective.icon className="w-7 h-7 text-blue-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {objective.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {objective.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Importância da Matemática */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gray-50 rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Relação com a Matemática
          </h3>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Este projeto utiliza ferramentas matemáticas essenciais como <span className="font-semibold text-blue-600">estatística descritiva</span>, <span className="font-semibold text-blue-600">análise de dados</span>, <span className="font-semibold text-blue-600">cálculo de porcentagens</span>, <span className="font-semibold text-blue-600">médias aritméticas</span> e <span className="font-semibold text-blue-600">representações gráficas</span> para compreender padrões de comportamento digital entre os jovens.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            A aplicação prática da matemática permite transformar dados brutos em informações significativas, contribuindo para a compreensão científica do fenômeno da digitalização na sociedade contemporânea.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
