# Wazuh documentation site

An unofficial documentation site about how the [Wazuh](https://wazuh.com) security platform works inside. It is not affiliated with Wazuh.

**Live site:** https://wazuh-doc.vercel.app

## Features

- Architecture, codebase and daemons
- File integrity monitoring (FIM): architecture and database
- Syscollector: architecture and database
- Dashboard integration, metrics and centralized configuration

## Built with

Next.js, React, TypeScript, Tailwind CSS, Radix UI

## Getting started

You need Node.js 18.18 or later.

```bash
git clone https://github.com/zeruhabesha/wazuh-doc.git
cd wazuh-doc
pnpm install
pnpm dev
```

Then open http://localhost:3000. To make a production build, run `npm run build` and then `npm start`.

## Project structure

| Path | Contents |
| --- | --- |
| `app/` | One folder for each topic |
| `components/` | Layout and UI components |
| `public/artifacts/` | Diagrams |
