-- Tabela de Estudantes
CREATE TABLE IF NOT EXISTS estudantes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  matricula TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  curso TEXT,
  status TEXT DEFAULT 'ativo',
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Professores
CREATE TABLE IF NOT EXISTS professores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  matricula TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  departamento TEXT,
  status TEXT DEFAULT 'ativo',
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Cursos
CREATE TABLE IF NOT EXISTS cursos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  codigo TEXT UNIQUE NOT NULL,
  descricao TEXT,
  departamento TEXT,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Departamentos
CREATE TABLE IF NOT EXISTS departamentos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  codigo TEXT UNIQUE NOT NULL,
  descricao TEXT,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Turnos
CREATE TABLE IF NOT EXISTS turnos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  hora_inicio TEXT NOT NULL,
  hora_fim TEXT NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Unidades (Campus)
CREATE TABLE IF NOT EXISTS unidades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  localizacao TEXT,
  codigo TEXT UNIQUE NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Atividades
CREATE TABLE IF NOT EXISTS atividades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo TEXT NOT NULL,
  descricao TEXT NOT NULL,
  detalhes TEXT,
  usuario_id UUID,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserir dados de exemplo para departamentos
INSERT INTO departamentos (nome, codigo, descricao) VALUES
  ('Engenharia', 'ENG', 'Departamento de Engenharia'),
  ('Administração', 'ADM', 'Departamento de Administração'),
  ('Saúde', 'SAU', 'Departamento de Saúde')
ON CONFLICT (codigo) DO NOTHING;

-- Inserir dados de exemplo para turnos
INSERT INTO turnos (nome, hora_inicio, hora_fim) VALUES
  ('Matutino', '07:00', '12:00'),
  ('Vespertino', '13:00', '18:00'),
  ('Noturno', '19:00', '23:00')
ON CONFLICT DO NOTHING;

-- Inserir dados de exemplo para unidades
INSERT INTO unidades (nome, localizacao, codigo) VALUES
  ('Campus Principal', 'São Paulo', 'MAIN'),
  ('Campus Zona Leste', 'São Paulo', 'EAST'),
  ('Campus Zona Oeste', 'São Paulo', 'WEST'),
  ('Campus Campinas', 'Campinas', 'CAMP'),
  ('Campus Ribeirão', 'Ribeirão Preto', 'RIBE')
ON CONFLICT (codigo) DO NOTHING;

-- Ativar Row Level Security
ALTER TABLE estudantes ENABLE ROW LEVEL SECURITY;
ALTER TABLE professores ENABLE ROW LEVEL SECURITY;
ALTER TABLE cursos ENABLE ROW LEVEL SECURITY;
ALTER TABLE departamentos ENABLE ROW LEVEL SECURITY;
ALTER TABLE turnos ENABLE ROW LEVEL SECURITY;
ALTER TABLE unidades ENABLE ROW LEVEL SECURITY;
ALTER TABLE atividades ENABLE ROW LEVEL SECURITY;

-- Criar políticas de leitura
CREATE POLICY "Permitir leitura pública" ON estudantes FOR SELECT USING (true);
CREATE POLICY "Permitir leitura pública" ON professores FOR SELECT USING (true);
CREATE POLICY "Permitir leitura pública" ON cursos FOR SELECT USING (true);
CREATE POLICY "Permitir leitura pública" ON departamentos FOR SELECT USING (true);
CREATE POLICY "Permitir leitura pública" ON turnos FOR SELECT USING (true);
CREATE POLICY "Permitir leitura pública" ON unidades FOR SELECT USING (true);
CREATE POLICY "Permitir leitura pública" ON atividades FOR SELECT USING (true);

-- Criar políticas de inserção
CREATE POLICY "Permitir inserção pública" ON estudantes FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir inserção pública" ON professores FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir inserção pública" ON cursos FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir inserção pública" ON departamentos FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir inserção pública" ON turnos FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir inserção pública" ON unidades FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir inserção pública" ON atividades FOR INSERT WITH CHECK (true);

-- Criar políticas de atualização
CREATE POLICY "Permitir atualização pública" ON estudantes FOR UPDATE USING (true);
CREATE POLICY "Permitir atualização pública" ON professores FOR UPDATE USING (true);
CREATE POLICY "Permitir atualização pública" ON cursos FOR UPDATE USING (true);
CREATE POLICY "Permitir atualização pública" ON departamentos FOR UPDATE USING (true);
CREATE POLICY "Permitir atualização pública" ON turnos FOR UPDATE USING (true);
CREATE POLICY "Permitir atualização pública" ON unidades FOR UPDATE USING (true);

-- Criar políticas de deleção
CREATE POLICY "Permitir deleção pública" ON estudantes FOR DELETE USING (true);
CREATE POLICY "Permitir deleção pública" ON professores FOR DELETE USING (true);
CREATE POLICY "Permitir deleção pública" ON cursos FOR DELETE USING (true);
CREATE POLICY "Permitir deleção pública" ON departamentos FOR DELETE USING (true);
CREATE POLICY "Permitir deleção pública" ON turnos FOR DELETE USING (true);
CREATE POLICY "Permitir deleção pública" ON unidades FOR DELETE USING (true);
