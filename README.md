# Ishwar Awasthi Portfolio

A React single-page portfolio built with Vite. It includes projects, work experience, certificates, blog posts, and contact details.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Development

```sh
npm install
npm run dev
```

## Checks

```sh
npm run lint
npm run build
```

The site is written in JavaScript and JSX; it has no Python source files or Python runtime dependency. Static documents and images are served from `public/`.

`public/` is the source location for static assets. Vite copies those files into `dist/` during `npm run build`; `dist/` is generated deployment output and is already ignored by Git. Keep and edit assets in `public/`, not in `dist/`.

The CV at `public/resource/Ishwar_Awasthi_CV.pdf` is included in Git so the portfolio's download links work after deployment.

Certificate PDFs and images in `public/certificates/` are included in Git so certificate previews and links work after deployment.

