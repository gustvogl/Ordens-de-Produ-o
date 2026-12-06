import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { pool } from './db.js';

dotenv.config();
const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const allowedStatuses = ['A Fazer', 'Em andamento', 'Em revisão', 'Concluído'];

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/api/orders', async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, code, title, product, planned_quantity, produced_quantity,
              status, git_evidence, responsible, actual_hours, updated_at
       FROM production_orders ORDER BY id`
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Não foi possível consultar as ordens.' });
  }
});

app.patch('/api/orders/:id/status', async (req, res) => {
  const id = Number(req.params.id);
  const { status, gitEvidence = '', responsible, actualHours } = req.body ?? {};
  const hours = Number(actualHours);

  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ message: 'Identificador inválido.' });
  if (!allowedStatuses.includes(status)) return res.status(400).json({ message: 'Status inválido.' });
  if (typeof responsible !== 'string' || !responsible.trim()) return res.status(400).json({ message: 'Informe o responsável.' });
  if (!Number.isFinite(hours) || hours < 0) return res.status(400).json({ message: 'Informe horas válidas (zero ou mais).' });
  if (typeof gitEvidence !== 'string' || gitEvidence.length > 500) return res.status(400).json({ message: 'A evidência Git deve ter até 500 caracteres.' });

  try {
    const { rows } = await pool.query(
      `UPDATE production_orders
       SET status = $1, git_evidence = $2, responsible = $3,
           actual_hours = $4, updated_at = NOW()
       WHERE id = $5
       RETURNING id, code, title, product, planned_quantity, produced_quantity,
                 status, git_evidence, responsible, actual_hours, updated_at`,
      [status, gitEvidence.trim(), responsible.trim(), hours, id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Ordem de produção não encontrada.' });
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Não foi possível atualizar a ordem.' });
  }
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`API disponível em http://localhost:${port}`));
