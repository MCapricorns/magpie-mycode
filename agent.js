// magpie agent plugin for MYCode.
//
// magpie writes four keys into `~/.mycode/settings.json`:
//   magpie.enabled  true while magpie serves the model
//   magpie.baseUrl  the gateway, ending in /v1
//   magpie.apiKey   MYCode's own gateway key (counts under "mycode")
//   magpie.model    the model picked in magpie (written by magpie itself,
//                   at the key path `model` below)
//
// `agent.model` names the key magpie writes the picked model to; `connect`
// returns the rest. MYCode reads the gateway's /v1/models list itself, so no
// model catalog is written here.
//
// MYCode adds the settings document envelope when it imports a fresh binding.
// Magpie edits the dotted paths in place in an existing document.
//
// The Library block lets magpie own the rest of MYCode's context:
//   instructions -> ~/.mycode/AGENTS.md
//   mcp          -> ~/.mycode/mcp.json   ({"mcpServers": {...}})
//   skills       -> ~/.mycode/skills     (<name>/SKILL.md folders)
//
// Docs: https://usemagpie.ai/docs/plugins#agents

export const agent = {
  id: "mycode",
  name: "MYCode",
  // MYCode's mark (wiki/images/logo.svg of its repository), inlined as a data
  // URI so magpie shows it without fetching anything. `icon.svg` beside this
  // file is the same picture, and package.json's magpie.icon carries it for
  // the plugin's own card.
  icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNTYiIGhlaWdodD0iMjU2IiB2aWV3Qm94PSIwIDAgMjU2IDI1NiIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsPSJNWUNvZGUiPgogIDxyZWN0IHg9IjgiIHk9IjgiIHdpZHRoPSIyNDAiIGhlaWdodD0iMjQwIiByeD0iNTgiIGZpbGw9IiNmZmZmZmYiLz4KICA8cGF0aCBkPSJNNzYgMTgyVjgybDUyIDU2IDUyLTU2djEwMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+Cg==",
  bin: "mycode-desktop",
  dir: "~/.mycode",
  config: "~/.mycode/settings.json",
  format: "json",
  model: "magpie.model",
  ua: ["mycode-agent"],
  notice:
    "MYCode refreshes the gateway binding automatically. Start a new task to use this model.",
  library: {
    instructions: "~/.mycode/AGENTS.md",
    mcp: "~/.mycode/mcp.json",
    mcpFormat: "claude",
    skills: "~/.mycode/skills",
  },
};

// Magpie applies these keys together with the selected model.
export function connect({ gateway, model } = {}) {
  const { v1, key } = gateway ?? {};
  if (!v1 && !key && !model) {
    return {};
  }
  if (typeof v1 !== "string" || !v1.trim() || typeof key !== "string" || !key.trim()) {
    throw new Error("MYCode needs a gateway URL and an agent key.");
  }
  return {
    "magpie.enabled": true,
    "magpie.baseUrl": v1,
    "magpie.apiKey": key,
  };
}
