import { motion } from "motion/react";
import { PieChart, Pie, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";
import { TrendingUp, Users, Clock, Smartphone, Loader2 } from "lucide-react";
import { useSurveyData } from "@/hooks/useSurveyData";
import { GRADE_COMPARISON, WEEKLY_USAGE, CHART_COLORS } from "@/data/project-data";

export function Dashboard() {
  const { totalParticipants, usageData, mentalHealthData, keyFindings, loading } = useSurveyData();

  const displayUsage = usageData.length > 0
    ? usageData
    : [
        { name: "Menos de 1h", value: 0, students: 0, percentage: 0 },
        { name: "1-3 horas", value: 0, students: 0, percentage: 0 },
        { name: "4-6 horas", value: 0, students: 0, percentage: 0 },
        { name: "Mais de 6h", value: 0, students: 0, percentage: 0 },
      ];

  const displayMental = mentalHealthData.length > 0
    ? mentalHealthData
    : [
        { impact: "Não influencia", percentage: 0 },
        { impact: "Influencia pouco", percentage: 0 },
        { impact: "Influencia bastante", percentage: 0 },
        { impact: "Muito negativo", percentage: 0 },
      ];

  const stats = [
    { icon: Users, label: "Total de Participantes", value: totalParticipants > 0 ? totalParticipants.toLocaleString() : "0" },
    { icon: Clock, label: "Média de Horas/Dia", value: "—" },
    { icon: Smartphone, label: "Uso Excessivo (4h+)", value: keyFindings[0]?.value || "—" },
    { icon: TrendingUp, label: "Respostas Coletadas", value: loading ? "..." : String(totalParticipants) },
  ];

  return (
    <section id="dashboard" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Dashboard Matemático
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Análise estatística e visualização de dados coletados através de pesquisa científica.
          </p>
        </motion.div>

        {loading && (
          <div className="flex items-center justify-center gap-3 mb-8 text-blue-600">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="font-medium">Carregando dados da pesquisa...</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-600 p-3 rounded-lg">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border-2 border-gray-100 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Distribuição de Tempo de Uso Diário
            </h3>
            {totalParticipants === 0 && !loading ? (
              <p className="text-gray-500 text-center py-12">Aguardando respostas...</p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={displayUsage}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name}: ${percentage}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="students"
                  >
                    {displayUsage.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border-2 border-gray-100 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Média de Horas por Série
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={GRADE_COMPARISON}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="grade" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="average" fill="#2563EB" name="Média (horas/dia)" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border-2 border-gray-100 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Impacto na Saúde Mental
            </h3>
            {totalParticipants === 0 && !loading ? (
              <p className="text-gray-500 text-center py-12">Aguardando respostas...</p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={displayMental} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="impact" type="category" width={150} />
                  <Tooltip />
                  <Bar dataKey="percentage" fill="#1E40AF" name="Porcentagem (%)" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border-2 border-gray-100 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Uso ao Longo da Semana
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={WEEKLY_USAGE}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="hours" stroke="#2563EB" strokeWidth={3} name="Horas/dia" />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {keyFindings.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Principais Descobertas
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-white">
              {keyFindings.map((finding, i) => (
                <div key={i}>
                  <div className="text-4xl font-bold mb-2">{finding.value}</div>
                  <p className="text-blue-100">{finding.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
