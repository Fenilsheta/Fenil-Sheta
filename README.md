# Fenil Sheta — Portfolio

A custom, responsive Next.js portfolio with a dark editorial / cybersecurity visual direction.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder to a new GitHub repository.
2. Import the repository in Vercel.
3. Keep the framework preset as Next.js and deploy. No environment variables are required.

## Personalize before publishing

Update `lib/data.ts` with verified profile information and real URLs. In particular:
- Replace the LinkedIn URL with your exact profile URL.
- Replace the GitHub project links with each repository URL.
- Replace research `#contact` links with the actual write-up URLs, if public.
- Add a resume PDF to `public/` and wire a download link if you want the resume CTA back.

The portfolio content was based on the publicly indexed content of https://fenilsheta.vercel.app/ and the supplied professional profile. No unverified client names, metrics, or security findings were invented.
