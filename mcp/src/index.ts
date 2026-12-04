import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { registerTools } from './tools.ts';
const INSTRUCTIONS =
  'APPersonal es la app de organización personal del usuario: tareas con fecha de entrega, ' +
  'agrupadas en proyectos y divididas en subtareas. El progreso de cada tarea (0-100) lo ' +
  'calcula la app a partir de sus subtareas: no lo inventes. Antes de modificar algo, ' +
  'localiza la tarea con listar_tareas o ver_tarea. Responde en el idioma del usuario.';
serveStdio(() => {
  const server = new McpServer(
    { name: 'appersonal', version: '0.1.0' },
    { capabilities: { tools: {} }, instructions: INSTRUCTIONS },
  );
  registerTools(server);
  return server;
});
