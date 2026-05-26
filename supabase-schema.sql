-- Rodar no SQL Editor do Supabase
-- https://supabase.com/dashboard/project/[seu-projeto]/sql/new

CREATE TABLE questionnaire_responses (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  responses JSONB NOT NULL
);

-- Opcional: política de segurança para permitir insert anônimo
ALTER TABLE questionnaire_responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Permitir insert anônimo"
  ON questionnaire_responses
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Política para leitura (apenas usuários autenticados podem ver)
CREATE POLICY "Apenas autenticados podem ler"
  ON questionnaire_responses
  FOR SELECT
  TO authenticated
  USING (true);
