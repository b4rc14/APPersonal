// =====================================================================
// mcp/src/tools.ts — las herramientas que puede usar la IA
// =====================================================================
// Cada herramienta tiene: un nombre, un título y una descripción (la IA las lee
// para decidir cuándo usarla, así que tienen que ser claras), un esquema de
// entrada con zod (qué datos necesita; el SDK comprueba que la IA los manda bien
// antes de llamar a tu código) y la función que hace el trabajo.
//
// annotations: pistas para la app de IA. readOnlyHint: true → solo lee (la IA la
// puede usar sin preguntarte). Las demás modifican datos: muchas apps te piden
// permiso antes. destructiveHint: false → no borra nada. idempotentHint: true →
// repetirla no cambia nada más (marcar dos veces = marcar una).
//
// ESCRIBE DEBAJO EL CÓDIGO DE ESTOS COMENTARIOS, BLOQUE A BLOQUE.
// =====================================================================

import type { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';
import * as api from './api.ts';
// ---------------------------------------------------------------------
// 2) LO QUE DEVUELVE UNA HERRAMIENTA
// ---------------------------------------------------------------------
// Una lista de contenidos (aquí, un texto) y, si algo falla, isError: true.
//
//    type ToolResult = {
//      content: { type: 'text'; text: string }[];
//      isError?: boolean;
//    };
type ToolResult = {
  content: { type: 'text'; text: string }[];
  isError?: boolean;
};
// ---------------------------------------------------------------------
// 3) FUNCIÓN AUXILIAR run
// ---------------------------------------------------------------------
// Ejecuta la acción y devuelve el resultado como texto JSON (la IA lo lee
// perfectamente). Si falla, devuelve el mensaje de error con isError: true, para que
// la IA sepa qué ha pasado en vez de quedarse sin respuesta.
// JSON.stringify(data, null, 2): JSON con sangría de 2 espacios (más legible).
//
//    async function run(action: () => Promise<unknown>): Promise<ToolResult> {
//      try {
//        const data = await action();
//        return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
//      } catch (error) {
//        const message = error instanceof Error ? error.message : 'Error desconocido';
//        return { content: [{ type: 'text', text: message }], isError: true };
//      }
//    }
async function run(action: () => Promise<unknown>): Promise<ToolResult> {
  try {
    const data = await action();
    return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error desconocido';
    return { content: [{ type: 'text', text: message }], isError: true };
  }
}

export function registerTools(server: McpServer): void {
  server.registerTool(
    'listar_proyectos',
    {
      title: 'Listar proyectos',
      description:
        'Devuelve los proyectos del usuario (asignaturas, trabajos...) con su id, nombre y color.',
      annotations: { readOnlyHint: true },
    },
    () => run(() => api.getProjects()),
  );

  server.registerTool(
    'listar_tareas',
    {
      title: 'Listar tareas',
      description:
        'Devuelve las tareas del usuario ordenadas por fecha de entrega (la más próxima primero), ' +
        'con su progreso de 0 a 100 y el nombre de su proyecto. Las fechas están en ISO 8601 (UTC).',
      inputSchema: z.object({
        proyecto_id: z.string().optional().describe('Solo las tareas de este proyecto'),
        incluir_completadas: z
          .boolean()
          .optional()
          .describe('Si es false, quita las tareas al 100 %. Por defecto, true'),
      }),
      annotations: { readOnlyHint: true },
    },
    ({ proyecto_id, incluir_completadas }) =>
      run(async () => {
        const [tasks, projects] = await Promise.all([api.getTasks(), api.getProjects()]);
        return tasks
          .filter((task) => !proyecto_id || task.projectId === proyecto_id)
          .filter((task) => incluir_completadas !== false || task.progress < 100)
          .map((task) => ({
            ...task,
            projectName: projects.find((project) => project.id === task.projectId)?.name,
          }));
      }),
  );

  server.registerTool(
    'ver_tarea',
    {
      title: 'Ver tarea',
      description:
        'Devuelve el detalle de una tarea: descripción, enlace de entrega, progreso y subtareas.',
      inputSchema: z.object({ tarea_id: z.string() }),
      annotations: { readOnlyHint: true },
    },
    ({ tarea_id }) => run(() => api.getTask(tarea_id)),
  );

  server.registerTool(
    'crear_tarea',
    {
      title: 'Crear tarea',
      description:
        'Crea una tarea. La fecha de entrega va en ISO 8601; si el usuario no dice la hora, ' +
        'usa las 23:59 de su hora local. Para ponerla en un proyecto, busca su id con listar_proyectos.',
      inputSchema: z.object({
        titulo: z.string().min(1),
        fecha_entrega: z.string().describe('Fecha y hora de entrega en ISO 8601'),
        proyecto_id: z.string().optional(),
        descripcion: z.string().optional(),
        enlace_entrega: z.string().url().optional().describe('Página donde se entrega'),
      }),
      annotations: { readOnlyHint: false, destructiveHint: false },
    },
    ({ titulo, fecha_entrega, proyecto_id, descripcion, enlace_entrega }) =>
      run(() =>
        api.createTask({
          title: titulo,
          dueDate: fecha_entrega,
          projectId: proyecto_id,
          description: descripcion,
          submissionLink: enlace_entrega,
        }),
      ),
  );

  server.registerTool(
    'crear_subtareas',
    {
      title: 'Desglosar una tarea en subtareas',
      description:
        'Añade una o varias subtareas a una tarea, en el orden dado. Úsala para dividir una tarea ' +
        'en pasos concretos y verificables. El peso (opcional, por defecto 1) indica cuánto cuenta ' +
        'cada subtarea en el progreso: pon más peso a las más largas.',
      inputSchema: z.object({
        tarea_id: z.string(),
        subtareas: z
          .array(
            z.object({
              titulo: z.string().min(1),
              peso: z.number().positive().optional(),
            }),
          )
          .min(1)
          .max(20),
      }),
      annotations: { readOnlyHint: false, destructiveHint: false },
    },
    ({ tarea_id, subtareas }) =>
      run(async () => {
        const created = [];
        for (const subtarea of subtareas) {
          created.push(await api.createSubtask(tarea_id, subtarea.titulo, subtarea.peso));
        }
        return created;
      }),
  );

  server.registerTool(
    'completar_subtarea',
    {
      title: 'Marcar una subtarea',
      description: 'Marca una subtarea como hecha (o como pendiente con completada: false).',
      inputSchema: z.object({
        subtarea_id: z.string(),
        completada: z.boolean().optional().describe('Por defecto, true'),
      }),
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true },
    },
    ({ subtarea_id, completada }) =>
      run(() => api.setSubtaskCompleted(subtarea_id, completada ?? true)),
  );

  server.registerTool(
    'completar_tarea',
    {
      title: 'Marcar una tarea como completada',
      description:
        'Marca una tarea entera como completada (y todas sus subtareas pendientes). ' +
        'Con completada: false solo se reabre si la tarea no tiene subtareas.',
      inputSchema: z.object({
        tarea_id: z.string(),
        completada: z.boolean().optional().describe('Por defecto, true'),
      }),
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true },
    },
    ({ tarea_id, completada }) => run(() => api.setTaskCompleted(tarea_id, completada ?? true)),
  );
}
