---
applyTo: "**/*.{js,jsx,ts,tsx}"
---

When the user asks for MUI-specific components, APIs, or examples, call `useMuiDocs` first, then use `fetchDocs` only with URLs returned by the MUI server.

This portfolio currently uses Tailwind CSS and Framer Motion. Keep those existing patterns unless the user explicitly requests Material UI components or dependencies.
