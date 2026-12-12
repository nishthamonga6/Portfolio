# Nishtha Monga — Portfolio

A responsive Next.js portfolio built with TypeScript, Tailwind CSS, Framer Motion
and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run lint` and
`npm run build` before deployment. The app can be deployed to Vercel without
additional configuration.

## Update portfolio content

- Edit profile details, contact links, experience, projects, skills, training,
  leadership and publication information in [`data/portfolio.ts`](./data/portfolio.ts).
- Add a public contact email and replace `ADD_LINKEDIN_URL` and
  `ADD_GITHUB_URL` in `data/portfolio.ts` with verified profile URLs. The contact
  form uses the email app on the visitor's device; it is not a server-side form
  endpoint.
- The resume is available on request; the source PDF is intentionally excluded
  from this public repository.
- Add authentic project images under `public/projects/` and certificate scans
  under `public/certificates/` when available. No screenshots or certificates
  were included with the initial project materials.
- Verify and complete experience dates, project implementation details,
  certificate dates, social URLs and the publication link before sharing the
  site publicly.

The portfolio intentionally uses editable placeholders for unavailable social
URLs, project evidence and images.
