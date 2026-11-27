// =====================================================================
// routes/subtasks.ts — rutas HTTP de una subtarea concreta
// =====================================================================
// Se monta en /api/subtasks. (Crear y listar subtareas va por la tarea:
// POST /api/tasks/:id/subtasks y GET /api/tasks/:id.)
//   PATCH  /api/subtasks/:id  → renombrar, cambiar peso, marcar/desmarcar como hecha
//   DELETE /api/subtasks/:id  → borrar
//
// ESCRIBE DEBAJO EL CÓDIGO DE ESTOS COMENTARIOS, BLOQUE A BLOQUE.
// =====================================================================

// ---------------------------------------------------------------------
// 1) IMPORTS Y ROUTER
// ---------------------------------------------------------------------
//    import { Router } from 'express';
//    import {
//      deleteSubtask,
//      findSubtaskById,
//      updateSubtask,
//    } from '../repositories/subtaskRepository';
//
//    export const subtasksRouter = Router();
import { Router } from 'express';
import { deleteSubtask, findSubtaskById, updateSubtask } from '../repositories/subtaskRepository';

export const subtasksRouter = Router();

subtasksRouter.patch('/:id', (req, res) => {
  const existing = findSubtaskById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Subtask not found' });

  const { title, weight, completed } = req.body;
  const changes: { title?: string; weight?: number; completedAt?: string } = {};

  if (typeof title === 'string' && title.trim() !== '') changes.title = title.trim();

  if (weight !== undefined) {
    if (typeof weight !== 'number' || weight <= 0) {
      return res.status(400).json({ error: 'weight must be a positive number' });
    }
    changes.weight = weight;
  }

  if (completed === true && !existing.completedAt) {
    changes.completedAt = new Date().toISOString();
  }
  if (completed === false) {
    changes.completedAt = undefined;
  }

  res.json(updateSubtask(existing.id, changes));
});

subtasksRouter.delete('/:id', (req, res) => {
  const isDeleted = deleteSubtask(req.params.id);
  if (!isDeleted) return res.status(404).json({ error: 'Subtask not found' });
  res.status(204).end();
});
