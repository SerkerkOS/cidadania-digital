import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type ResponseRow = {
  question: string;
  selectedOption: string;
  optionIndex: number;
};

type SurveyRow = {
  id: number;
  created_at: string;
  responses: ResponseRow[];
};

function mapOptionToChartName(question: string, option: string): string {
  if (question === "Quanto tempo você passa por dia nas redes sociais?") {
    const map: Record<string, string> = {
      "Menos de 1 hora": "Menos de 1h",
      "Entre 1 e 3 horas": "1-3 horas",
      "Entre 4 e 6 horas": "4-6 horas",
      "Mais de 6 horas": "Mais de 6h",
    };
    return map[option] || option;
  }
  if (question === "Você acredita que as redes sociais influenciam sua saúde mental?") {
    const map: Record<string, string> = {
      "Não influenciam": "Não influencia",
      "Influenciam pouco": "Influencia pouco",
      "Influenciam bastante": "Influencia bastante",
      "Influenciam muito negativamente": "Muito negativo",
    };
    return map[option] || option;
  }
  return option;
}

function getQuestionKey(question: string): string {
  if (question.includes("Quanto tempo você passa")) return "usage";
  if (question.includes("redes sociais influenciam sua saúde mental")) return "mental";
  return "other";
}

export type UsageEntry = { name: string; value: number; students: number; percentage: number };
export type MentalHealthEntry = { impact: string; percentage: number };
export type KeyFinding = { value: string; description: string };

export function useSurveyData() {
  const [totalParticipants, setTotalParticipants] = useState(0);
  const [usageData, setUsageData] = useState<UsageEntry[]>([]);
  const [mentalHealthData, setMentalHealthData] = useState<MentalHealthEntry[]>([]);
  const [keyFindings, setKeyFindings] = useState<KeyFinding[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const { data, error } = await supabase
        .from("questionnaire_responses")
        .select("responses");

      if (error) throw error;

      const rows = (data as { responses: ResponseRow[] }[]) || [];
      const total = rows.length;
      setTotalParticipants(total);

      if (total === 0) return;

      // Question 1: usage time distribution
      const usageCounts: Record<string, number> = {};
      // Question 3: mental health impact
      const mentalCounts: Record<string, number> = {};

      let excessiveCount = 0; // 4+ hours
      let mentalImpactCount = 0; // influenced negatively

      for (const row of rows) {
        for (const r of row.responses) {
          if (getQuestionKey(r.question) === "usage") {
            const name = mapOptionToChartName(r.question, r.selectedOption);
            usageCounts[name] = (usageCounts[name] || 0) + 1;
            if (r.optionIndex >= 2) excessiveCount++;
          }
          if (getQuestionKey(r.question) === "mental") {
            const impact = mapOptionToChartName(r.question, r.selectedOption);
            mentalCounts[impact] = (mentalCounts[impact] || 0) + 1;
            if (r.optionIndex >= 1) mentalImpactCount++;
          }
        }
      }

      const usage: UsageEntry[] = Object.entries(usageCounts).map(([name, count]) => ({
        name,
        value: Math.round((count / total) * 100),
        students: count,
        percentage: Math.round((count / total) * 100),
      }));
      setUsageData(usage);

      const mental: MentalHealthEntry[] = Object.entries(mentalCounts).map(([impact, count]) => ({
        impact,
        percentage: Math.round((count / total) * 100),
      }));
      setMentalHealthData(mental);

      const findings: KeyFinding[] = [];
      if (excessiveCount > 0) {
        findings.push({
          value: `${Math.round((excessiveCount / total) * 100)}%`,
          description: "dos estudantes usam mais de 4 horas por dia",
        });
      }
      if (mentalImpactCount > 0) {
        findings.push({
          value: `${Math.round((mentalImpactCount / total) * 100)}%`,
          description: "relatam impacto na saúde mental",
        });
      }
      setKeyFindings(findings);
    } catch (err) {
      console.error("Erro ao buscar dados da pesquisa:", err);
    } finally {
      setLoading(false);
    }
  }

  return {
    totalParticipants,
    usageData,
    mentalHealthData,
    keyFindings,
    loading,
  };
}
