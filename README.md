# Klevert Opee · Engineering portfolio

A minimal Next.js profile with a short introduction and links to GitHub, LinkedIn, and email. The homepage lives in `src/app/page.js`, the palette in `src/app/globals.css`, and contact details in `src/lib/site.js`.

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production preview, run `npm run build` and `npm start`.

To test the development server from a phone on your local network, add your computer's local IP address to an ignored `.env.local` file, then restart the dev server:

```sh
NEXT_DEV_ALLOWED_ORIGINS=192.168.1.10
```

Replace the example with your computer's actual address and open that address on the phone at port 3000. For multiple trusted development hosts, separate the addresses with commas.

## Verify

```sh
npm run format:check
npm run lint
npm run typecheck
npm run build
```

The type check covers site metadata and project content.
