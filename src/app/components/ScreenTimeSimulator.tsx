import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Clock, Calendar, AlertTriangle } from "lucide-react";

export function ScreenTimeSimulator() {
  const [hours, setHours] = useState(5);
  const [hoursPerWeek, setHoursPerWeek] = useState(0);
  const [hoursPerMonth, setHoursPerMonth] = useState(0);
  const [daysPerYear, setDaysPerYear] = useState(0);

  useEffect(() => {
    setHoursPerWeek(hours * 7);
    setHoursPerMonth(hours * 30);
    setDaysPerYear(Math.round((hours * 365) / 24 * 10) / 10);
  }, [hours]);

  const getWarningLevel = () => {
    if (hours < 2) return { color: "green", text: "Uso moderado", bg: "bg-green-50", border: "border-green-200" };
    if (hours < 4) return { color: "yellow", text: "Uso elevado", bg: "bg-yellow-50", border: "border-yellow-200" };
    if (hours < 6) return { color: "orange", text: "Uso excessivo", bg: "bg-orange-50", border: "border-orange-200" };
    return { color: "red", text: "Uso muito excessivo", bg: "bg-red-50", border: "border-red-200" };
  };

  const warning = getWarningLevel();

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Simulador de Tempo de Tela
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Descubra quanto tempo você realmente passa nas redes sociais e como isso impacta sua vida.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-2xl p-8 md:p-12"
          >
            {/* Input section */}
            <div className="mb-12">
              <label className="block text-xl font-bold text-gray-900 mb-4">
                Quantas horas por dia você usa redes sociais?
              </label>
              <div className="flex items-center gap-6">
                <input
                  type="range"
                  min="0"
                  max="16"
                  step="0.5"
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="flex-1 h-3 bg-blue-200 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #2563EB 0%, #2563EB ${(hours / 16) * 100}%, #DBEAFE ${(hours / 16) * 100}%, #DBEAFE 100%)`
                  }}
                />
                <div className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold text-2xl min-w-[100px] text-center">
                  {hours}h
                </div>
              </div>
            </div>

            {/* Warning badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`${warning.bg} ${warning.border} border-2 rounded-xl p-4 mb-8 flex items-center gap-3`}
            >
              <AlertTriangle className={`w-6 h-6 text-${warning.color}-600`} />
              <span className={`text-${warning.color}-800 font-semibold`}>{warning.text}</span>
            </motion.div>

            {/* Results cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 text-center"
              >
                <Clock className="w-10 h-10 text-blue-600 mx-auto mb-3" />
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {hoursPerWeek}h
                </div>
                <div className="text-gray-600 font-medium">Por Semana</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 text-center"
              >
                <Calendar className="w-10 h-10 text-blue-600 mx-auto mb-3" />
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {hoursPerMonth}h
                </div>
                <div className="text-gray-600 font-medium">Por Mês</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-center"
              >
                <div className="text-5xl mb-2">📱</div>
                <div className="text-4xl font-bold text-white mb-2">
                  {daysPerYear}
                </div>
                <div className="text-blue-100 font-medium">Dias por Ano</div>
              </motion.div>
            </div>

            {/* Impact visualization */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                O que você poderia fazer com esse tempo:
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">
                    Ler aproximadamente <span className="font-bold text-blue-600">{Math.round(hoursPerMonth * 2)}</span> livros por ano
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">
                    Aprender <span className="font-bold text-blue-600">3-4 novas habilidades</span> profissionais
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">
                    Praticar exercícios por <span className="font-bold text-blue-600">{hoursPerMonth}</span> horas mensais
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">
                    Dedicar <span className="font-bold text-blue-600">{Math.round(daysPerYear)}</span> dias inteiros para projetos pessoais
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
