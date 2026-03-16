This project is a Next.js App Router site that renders a GSAP-powered carpet animation.

## Local development

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Vercel deployment

This repo is now configured for the standard Vercel + Next.js deployment flow:

- No `output: 'export'`
- No GitHub Pages `basePath`
- No global `images.unoptimized`
- A pinned `turbopack.root` so builds stay scoped to this app directory

To deploy:

1. Push this folder to a Git provider supported by Vercel.
2. Import the repository into Vercel.
3. Keep the detected framework preset as `Next.js`.
4. Leave the build settings at their defaults unless your team has custom env vars to add.
5. Deploy.

## Scripts

- `npm run dev` starts the local development server.
- `npm run build` creates a production build.
- `npm run start` serves the production build locally.
- `npm run lint` runs ESLint.

## References

- [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying)
- [Next.js `basePath` config](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath)
- [Next.js Turbopack `root` config](https://nextjs.org/docs/app/api-reference/config/next-config-js/turbopack#root-directory)
- [Vercel Next.js framework docs](https://vercel.com/docs/frameworks/nextjs)
