# Rainbow Beach Stays

Independent accommodation and travel guide for Rainbow Beach, Queensland.

**Brand:** Rainbow Beach Stays  
**Domain:** www.rainbowbeachholidaypark.com.au  
 
**Disclaimer:** An independent guide to Rainbow Beach, not affiliated with any holiday park.

Design and site setup are modelled on [Mr Resort](https://mrresort.com.au). SEO/sitemap/robots/JSON-LD and guide/author patterns follow Hostels Australia where Mr Resort has no equivalent.

## Local development

```sh
npm ci
npm run build
npm start
```

For development: `npm run dev`.

## Vercel

Create a new Vercel project pointed at this repository:

| Setting | Value |
| --- | --- |
| Root Directory | `.` |
| Framework | Next.js |
| Build Command | `npm run build` |
| Install Command | `npm ci` / `npm install` |
| Production Branch | `main` |
| Domain | `www.rainbowbeachholidaypark.com.au` |

No required env vars. Contact form uses FormSubmit (same approach as Mr Resort); update the form email in `app/contact-us/contact-us-client.tsx` if needed.
