# Changelog

## 0.1.5

- New scope `analyses:read`, requested by default. It enables the
  `search_analyses` tool, which searches your saved analyses by meaning.
- **Already logged in?** Run `npx @agustinlzn/finpilot-mcp login` again to get
  the new scope. Your saved token does not gain it on its own. Run it from the
  project that uses Finpilot so its `.mcp.json` gets the new token, then restart
  your MCP client.
- `--version` now reports the released version (it was stuck at 0.1.2).
