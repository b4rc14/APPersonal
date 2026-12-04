# mcp/ — servidor MCP de APPersonal

Permite que una IA (Claude, Copilot, Gemini...) consulte y gestione tus tareas: listarlas, crearlas, **desglosarlas en subtareas** y marcarlas como hechas. Es la **v2** del README principal.

Es una capa fina: cada herramienta llama a la API REST (`api/`), igual que la web. **La API tiene que estar arrancada** (`npm run dev:api`) para que funcione.

## Herramientas

| Herramienta          | Qué hace                                         | ¿Modifica? |
| -------------------- | ------------------------------------------------ | ---------- |
| `listar_proyectos`   | Lista los proyectos                              | No         |
| `listar_tareas`      | Lista las tareas con su progreso                 | No         |
| `ver_tarea`          | Detalle de una tarea con sus subtareas           | No         |
| `crear_tarea`        | Crea una tarea                                   | Sí         |
| `crear_subtareas`    | Desglosa una tarea en varias subtareas de golpe  | Sí         |
| `completar_subtarea` | Marca o desmarca una subtarea                    | Sí         |
| `completar_tarea`    | Marca la tarea entera (y sus subtareas)          | Sí         |

Borrar no está disponible para la IA a propósito: es irreversible y se hace desde la web.

## Conectarlo a una IA (local, por stdio)

El servidor es un programa que la app de IA arranca en tu ordenador: `node <ruta a APPersonal>/mcp/src/index.ts`. Hace falta **Node 24** (ejecuta TypeScript directamente, sin compilar). Antes, ejecuta `npm install` en la raíz del repo.

### Claude Desktop

Ajustes → Desarrollador → Editar configuración (abre `claude_desktop_config.json`) y añade:

```json
{
  "mcpServers": {
    "appersonal": {
      "command": "node",
      "args": ["C:\\Users\\TU_USUARIO\\Documentos\\APPersonal\\mcp\\src\\index.ts"]
    }
  }
}
```

Reinicia Claude Desktop del todo. En un chat nuevo, las herramientas de `appersonal` aparecen en el menú de herramientas.

### Claude Code

Desde la raíz del repo:

```bash
claude mcp add appersonal -- node mcp/src/index.ts
```

### VS Code (GitHub Copilot, modo agente)

Ya está configurado en `.vscode/mcp.json`: al abrir el repo, VS Code ofrece arrancar el servidor `appersonal`. En el chat de Copilot, en modo **Agent**, aparecen sus herramientas.

### Otras IAs (Gemini CLI, Cursor...)

Cualquier cliente con MCP local sirve: se configura con el mismo comando (`node` + la ruta a `mcp/src/index.ts`) en su archivo de ajustes de servidores MCP.

## Variables de entorno

- `APPERSONAL_API_URL`: dirección de la API (por defecto `http://localhost:3000/api`).

## Más adelante (remoto)

Para usarlo desde ChatGPT, claude.ai en la web o el móvil hace falta la versión **remota** (Streamable HTTP), con la API publicada en internet y login con OAuth. Las herramientas de `src/tools.ts` se reutilizan tal cual.
