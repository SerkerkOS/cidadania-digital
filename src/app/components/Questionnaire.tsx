import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { QUESTIONS } from "@/data/project-data";
import type { Question } from "@/data/types";

const questions: Question[] = QUESTIONS as unknown as Question[];

export function Questionnaire() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    if (!answers.every(answer => answer !== -1)) return;

    setSaving(true);
    setError(null);

    const responses = questions.map((q, i) => ({
      question: q.question,
      selectedOption: q.options[answers[i]],
      optionIndex: answers[i]
    }));

    const { error: saveError } = await supabase
      .from("questionnaire_responses")
      .insert({ responses });

    if (saveError) {
      console.error("Erro ao salvar:", saveError);
      setError("Erro ao salvar respostas. Tente novamente.");
      setSaving(false);
      return;
    }

    setSaving(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="questionnaire" className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-12 text-center"
          >
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Obrigado pela Participação!
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              Suas respostas foram registradas com sucesso e contribuirão para nossa pesquisa sobre tecnologias digitais e participação cidadã no Ceará.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setCurrentQuestion(0);
                setAnswers(new Array(questions.length).fill(-1));
                setError(null);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300"
            >
              Responder Novamente
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="questionnaire" className="py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Questionário Interativo
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Participe da nossa pesquisa e ajude a construir conhecimento sobre o uso de tecnologias digitais entre jovens do Ceará.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">
                Questão {currentQuestion + 1} de {questions.length}
              </span>
              <span className="text-sm font-semibold text-blue-600">
                {Math.round(progress)}% concluído
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-r from-blue-600 to-blue-400 h-3 rounded-full"
              />
            </div>
          </div>

          {/* Question card */}
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-8"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
              {questions[currentQuestion].question}
            </h3>

            <div className="space-y-4">
              {questions[currentQuestion].options.map((option, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAnswer(index)}
                  className={`w-full flex items-center gap-4 p-5 rounded-xl border-2 transition-all duration-300 ${
                    answers[currentQuestion] === index
                      ? "border-blue-600 bg-blue-50 shadow-md"
                      : "border-gray-200 hover:border-blue-300 bg-white"
                  }`}
                >
                  {answers[currentQuestion] === index ? (
                    <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                  <span className={`text-lg text-left ${
                    answers[currentQuestion] === index
                      ? "text-blue-900 font-medium"
                      : "text-gray-700"
                  }`}>
                    {String.fromCharCode(65 + index)}) {option}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 bg-red-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-xl text-center font-medium"
            >
              {error}
            </motion.div>
          )}

          {/* Navigation buttons */}
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="px-6 py-3 rounded-lg font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-gray-300 hover:border-blue-600 hover:bg-blue-50"
            >
              Anterior
            </button>

            {currentQuestion === questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                disabled={answers.some(answer => answer === -1) || saving}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {saving ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Salvando...</>
                ) : (
                  "Enviar Respostas"
                )}
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={answers[currentQuestion] === -1}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Próxima
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
