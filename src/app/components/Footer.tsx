import { motion } from "motion/react";
import { Mail, Instagram, Facebook, Twitter, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4">Sobre o Projeto</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Projeto científico apresentado na área de Matemática do Ceará Científico, investigando o impacto das tecnologias digitais na participação cidadã.
            </p>
            <div className="flex items-center gap-2 text-blue-400">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Ceará, Brasil</span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Sobre o Projeto
                </a>
              </li>
              <li>
                <a href="#questionnaire" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Questionário
                </a>
              </li>
              <li>
                <a href="#dashboard" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Dashboard
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Resultados
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Ceará Científico */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-4">Ceará Científico</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Área: Matemática</li>
              <li>• Categoria: Ensino Médio</li>
              <li>• Modalidade: Pesquisa Científica</li>
              <li>• Ano: 2026</li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-4">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-blue-400" />
                <a href="mailto:contato@projeto.ce.br" className="hover:text-blue-400 transition-colors">
                  contato@projeto.ce.br
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-blue-400" />
                <span>(85) 9999-9999</span>
              </div>
            </div>

            {/* Social media */}
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="bg-gray-700 hover:bg-blue-600 p-2 rounded-lg transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-gray-700 hover:bg-blue-600 p-2 rounded-lg transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-gray-700 hover:bg-blue-600 p-2 rounded-lg transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gray-400 text-center md:text-left"
            >
              © 2026 Tecnologias Digitais e Participação Cidadã no Ceará. Todos os direitos reservados.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex gap-6 text-sm text-gray-400"
            >
              <a href="#" className="hover:text-blue-400 transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                Termos de Uso
              </a>
            </motion.div>
          </div>
        </div>

        {/* Credits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 px-6 py-3 rounded-lg">
            <p className="text-white font-semibold">
              Desenvolvido com dedicação para o Ceará Científico 2026
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
