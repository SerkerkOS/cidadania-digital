import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, X } from "lucide-react";

interface CityData {
  name: string;
  participants: number;
  averageHours: number;
  percentage: number;
  position: { x: string; y: string };
}

const cities: CityData[] = [
  {
    name: "Fortaleza",
    participants: 487,
    averageHours: 5.2,
    percentage: 68,
    position: { x: "75%", y: "30%" }
  },
  {
    name: "Sobral",
    participants: 156,
    averageHours: 4.8,
    percentage: 62,
    position: { x: "25%", y: "15%" }
  },
  {
    name: "Juazeiro do Norte",
    participants: 198,
    averageHours: 4.5,
    percentage: 58,
    position: { x: "60%", y: "85%" }
  },
  {
    name: "Crato",
    participants: 142,
    averageHours: 4.3,
    percentage: 55,
    position: { x: "65%", y: "88%" }
  },
  {
    name: "Maracanaú",
    participants: 98,
    averageHours: 5.0,
    percentage: 65,
    position: { x: "72%", y: "35%" }
  },
  {
    name: "Caucaia",
    participants: 87,
    averageHours: 4.9,
    percentage: 64,
    position: { x: "68%", y: "28%" }
  },
  {
    name: "Itapipoca",
    participants: 79,
    averageHours: 4.6,
    percentage: 60,
    position: { x: "50%", y: "25%" }
  }
];

export function CearaMap() {
  const [selectedCity, setSelectedCity] = useState<CityData | null>(null);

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
            Mapa Interativo do Ceará
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore os dados de participação por cidade e descubra padrões regionais de uso de tecnologias digitais.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 md:p-16 shadow-2xl"
          >
            {/* Stylized Ceará map representation */}
            <div className="relative w-full aspect-[4/3] bg-white rounded-xl shadow-inner overflow-hidden">
              {/* Map background with gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-blue-50 to-white"></div>

              {/* Decorative grid */}
              <svg className="absolute inset-0 w-full h-full opacity-20">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2563EB" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>

              {/* Ceará state outline (simplified shape) */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
                <path
                  d="M 100 50 L 300 60 L 320 100 L 310 180 L 280 250 L 200 260 L 150 240 L 120 200 L 80 150 L 90 100 Z"
                  fill="#DBEAFE"
                  stroke="#2563EB"
                  strokeWidth="2"
                  className="opacity-50"
                />
              </svg>

              {/* City markers */}
              {cities.map((city, index) => (
                <motion.div
                  key={city.name}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="absolute"
                  style={{
                    left: city.position.x,
                    top: city.position.y,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedCity(city)}
                    className="relative group"
                  >
                    {/* Pulse animation */}
                    <span className="absolute inset-0 rounded-full bg-blue-600 animate-ping opacity-75"></span>

                    {/* City marker */}
                    <div className="relative bg-blue-600 rounded-full p-3 shadow-lg group-hover:bg-blue-700 transition-colors">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>

                    {/* City label */}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 whitespace-nowrap bg-gray-900 text-white px-3 py-1 rounded-lg text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      {city.name}
                    </div>
                  </motion.button>
                </motion.div>
              ))}
            </div>

            {/* Instructions */}
            <div className="mt-6 text-center text-gray-600 text-sm">
              Clique nos marcadores para ver estatísticas detalhadas de cada cidade
            </div>
          </motion.div>

          {/* City details modal */}
          <AnimatePresence>
            {selectedCity && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                onClick={() => setSelectedCity(null)}
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">
                        {selectedCity.name}
                      </h3>
                      <p className="text-gray-600">Estatísticas da Cidade</p>
                    </div>
                    <button
                      onClick={() => setSelectedCity(null)}
                      className="bg-gray-100 hover:bg-gray-200 p-2 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-blue-50 rounded-xl p-4">
                      <div className="text-sm text-gray-600 mb-1">Participantes</div>
                      <div className="text-3xl font-bold text-blue-600">
                        {selectedCity.participants}
                      </div>
                      <div className="text-sm text-gray-500 mt-1">estudantes</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="text-sm text-gray-600 mb-1">Média de Uso</div>
                        <div className="text-2xl font-bold text-gray-900">
                          {selectedCity.averageHours}h
                        </div>
                        <div className="text-xs text-gray-500 mt-1">por dia</div>
                      </div>

                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="text-sm text-gray-600 mb-1">Uso Elevado</div>
                        <div className="text-2xl font-bold text-gray-900">
                          {selectedCity.percentage}%
                        </div>
                        <div className="text-xs text-gray-500 mt-1">dos alunos</div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Percentual de Participação</span>
                        <span className="text-sm font-semibold text-blue-600">
                          {Math.round((selectedCity.participants / 1247) * 100)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-600 to-blue-400 h-2 rounded-full"
                          style={{ width: `${(selectedCity.participants / 1247) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Summary statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mt-12 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">7</div>
            <div className="text-blue-100">Cidades Participantes</div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">1.247</div>
            <div className="text-blue-100">Total de Estudantes</div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">4.8h</div>
            <div className="text-blue-100">Média Estadual</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
