import { useState } from "react";
import { motion } from "motion/react";
import { Trophy, Award, Star, Shield, BookOpen, Zap, Target, Users } from "lucide-react";

export function Gamification() {
  const [selectedBadge, setSelectedBadge] = useState<number | null>(null);

  const badges = [
    {
      icon: Trophy,
      title: "Cidadão Digital",
      description: "Complete o questionário e contribua para a pesquisa",
      points: 100,
      color: "from-yellow-400 to-yellow-600",
      unlocked: true
    },
    {
      icon: BookOpen,
      title: "Especialista em Dados",
      description: "Explore todas as seções do dashboard matemático",
      points: 150,
      color: "from-blue-400 to-blue-600",
      unlocked: true
    },
    {
      icon: Shield,
      title: "Detector de Fake News",
      description: "Aprenda sobre verificação de informações",
      points: 200,
      color: "from-green-400 to-green-600",
      unlocked: false
    },
    {
      icon: Star,
      title: "Influenciador Consciente",
      description: "Compartilhe o projeto com 5 amigos",
      points: 250,
      color: "from-purple-400 to-purple-600",
      unlocked: false
    },
    {
      icon: Zap,
      title: "Matemático Digital",
      description: "Compreenda todas as análises estatísticas",
      points: 300,
      color: "from-red-400 to-red-600",
      unlocked: false
    },
    {
      icon: Target,
      title: "Uso Consciente",
      description: "Complete o simulador de tempo de tela",
      points: 180,
      color: "from-indigo-400 to-indigo-600",
      unlocked: true
    }
  ];

  const userStats = {
    totalPoints: 430,
    level: 3,
    badgesUnlocked: 3,
    rank: 127
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Sistema de Conquistas
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Participe, aprenda e ganhe medalhas enquanto contribui para o conhecimento científico.
          </p>
        </motion.div>

        {/* User stats */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-6 shadow-lg text-center"
            >
              <div className="text-4xl font-bold text-blue-600 mb-2">{userStats.totalPoints}</div>
              <div className="text-sm text-gray-600">Pontos Totais</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg text-center"
            >
              <div className="text-4xl font-bold text-blue-600 mb-2">Nível {userStats.level}</div>
              <div className="text-sm text-gray-600">Seu Nível</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl p-6 shadow-lg text-center"
            >
              <div className="text-4xl font-bold text-blue-600 mb-2">{userStats.badgesUnlocked}/6</div>
              <div className="text-sm text-gray-600">Medalhas</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl p-6 shadow-lg text-center"
            >
              <div className="text-4xl font-bold text-blue-600 mb-2">#{userStats.rank}</div>
              <div className="text-sm text-gray-600">Ranking</div>
            </motion.div>
          </div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-6 bg-white rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Progresso para Nível 4</span>
              <span className="text-sm font-semibold text-blue-600">70/100 XP</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "70%" }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="bg-gradient-to-r from-blue-600 to-blue-400 h-3 rounded-full"
              />
            </div>
          </motion.div>
        </div>

        {/* Badges grid */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => setSelectedBadge(selectedBadge === index ? null : index)}
              className={`relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer ${
                !badge.unlocked ? 'opacity-60' : ''
              }`}
            >
              {/* Badge icon */}
              <div className={`bg-gradient-to-br ${badge.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                <badge.icon className="w-10 h-10 text-white" />
              </div>

              {/* Badge title */}
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                {badge.title}
              </h3>

              {/* Badge description */}
              <p className="text-gray-600 text-center mb-4 text-sm">
                {badge.description}
              </p>

              {/* Points badge */}
              <div className="flex items-center justify-center gap-2 bg-blue-50 rounded-lg py-2 px-4">
                <Star className="w-4 h-4 text-blue-600" />
                <span className="font-semibold text-blue-600">{badge.points} pontos</span>
              </div>

              {/* Unlocked badge */}
              {badge.unlocked && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4 bg-green-500 text-white rounded-full p-2"
                >
                  <Award className="w-5 h-5" />
                </motion.div>
              )}

              {/* Locked overlay */}
              {!badge.unlocked && (
                <div className="absolute top-4 right-4 bg-gray-400 text-white rounded-full p-2">
                  <Shield className="w-5 h-5" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Leaderboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mt-16 bg-white rounded-2xl p-8 shadow-xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-8 h-8 text-blue-600" />
            <h3 className="text-2xl font-bold text-gray-900">
              Ranking dos Participantes
            </h3>
          </div>

          <div className="space-y-3">
            {[
              { name: "Maria Silva", points: 850, level: 5, rank: 1 },
              { name: "João Santos", points: 720, level: 4, rank: 2 },
              { name: "Ana Costa", points: 690, level: 4, rank: 3 },
              { name: "Você", points: 430, level: 3, rank: 127, highlight: true }
            ].map((user, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center justify-between p-4 rounded-xl ${
                  user.highlight
                    ? 'bg-blue-50 border-2 border-blue-600'
                    : 'bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`font-bold text-lg ${
                    user.rank === 1 ? 'text-yellow-600' :
                    user.rank === 2 ? 'text-gray-500' :
                    user.rank === 3 ? 'text-orange-600' :
                    'text-gray-600'
                  }`}>
                    #{user.rank}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{user.name}</div>
                    <div className="text-sm text-gray-600">Nível {user.level}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-blue-600">{user.points}</div>
                  <div className="text-sm text-gray-600">pontos</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
