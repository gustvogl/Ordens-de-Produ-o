CREATE TABLE IF NOT EXISTS production_orders (
  id SERIAL PRIMARY KEY,
  code VARCHAR(20) NOT NULL UNIQUE,
  title VARCHAR(160) NOT NULL,
  product VARCHAR(120) NOT NULL,
  planned_quantity INTEGER NOT NULL DEFAULT 0 CHECK (planned_quantity >= 0),
  produced_quantity INTEGER NOT NULL DEFAULT 0 CHECK (produced_quantity >= 0),
  status VARCHAR(30) NOT NULL DEFAULT 'A Fazer'
    CHECK (status IN ('A Fazer', 'Em andamento', 'Em revisão', 'Concluído')),
  git_evidence TEXT,
  responsible VARCHAR(120) NOT NULL DEFAULT 'Não atribuído',
  actual_hours NUMERIC(8,2) NOT NULL DEFAULT 0 CHECK (actual_hours >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO production_orders (code, title, product, planned_quantity, produced_quantity, status, responsible, actual_hours)
VALUES
 ('OP-001', 'Produção de cabos de energia', 'Cabo de cobre 10 mm²', 1200, 350, 'Em andamento', 'Gustavo Luís Ferreira Silva', 4.5),
 ('OP-002', 'Inspeção de lote industrial', 'Cabo flexível 2,5 mm²', 800, 0, 'A Fazer', 'Mariana Costa', 0),
 ('OP-003', 'Finalização de lote', 'Cabo de potência 16 mm²', 500, 500, 'Concluído', 'Rafael Santos', 7.0)
ON CONFLICT (code) DO NOTHING;
