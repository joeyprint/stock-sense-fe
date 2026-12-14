This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy

Production runs on Google Cloud Run in Singapore, next to the API, behind a Google login (IAP): only the emails you allow can open it.

```sh
make deploy   # release the current commit
```

It needs a clean git tree, and `GCP_PROJECT` and `CLOUDSDK_ACTIVE_CONFIG_NAME` in `.env.local` (same values as in `stock-sense-api/.env`). Run `gcloud` by hand after `set -a; source .env.local; set +a`, so it uses the same account.

- Roll back: `gcloud run services update-traffic stocksense-web --to-revisions=<revision>=100`, and `--to-latest` to return.
- **Never turn the login off.** The server adds the API key to every call without checking who is asking.

<details>
<summary>One-time setup</summary>

The API must be deployed first. Then create an account that can read `API_KEY` and nothing else:

```sh
gcloud iam service-accounts create stocksense-web --project=$GCP_PROJECT
gcloud secrets add-iam-policy-binding API_KEY --role=roles/secretmanager.secretAccessor --project=$GCP_PROJECT \
  --member=serviceAccount:stocksense-web@$GCP_PROJECT.iam.gserviceaccount.com
make deploy
```

Nobody can open the site yet. Turn the login on in the Google Cloud console (the first time cannot be done with `gcloud`):

1. Cloud Run → `stocksense-web` → **Security** → **Require authentication** → **Identity-Aware Proxy (IAP)**.
2. **Edit policy** → add the Google accounts that may open the site → **Save**.
3. Security → Identity-Aware Proxy → `stocksense-web` → **⋮** → **Settings** → **Custom OAuth** → **Configure consent screen** (audience **External**) → **Auto generate credentials** → **Save**. Google-Managed OAuth only works inside an organization: without this step the site answers `Empty Google Account OAuth client ID(s)/secret(s)`.

Leave IAP off for `stocksense-api`: the web server calls it with the API key and cannot pass a Google login.

</details>

# stock-sense-fe
