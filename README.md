# Altara Builders website

The website for **altarabuilders.com**, built with [Astro](https://astro.build) and hosted on [Vercel](https://vercel.com).

- **Astro** turns the files in `src/` into a fast, plain HTML website.
- **GitHub** stores the code. Every time a change is pushed, Vercel rebuilds and publishes the site automatically.
- **Vercel** hosts the site for free and gives it HTTPS.
- **Hostinger** keeps the domain. We only point its DNS at Vercel.

## Where things are

| What | File |
| --- | --- |
| All text: company details, phone, address, services, projects, process | `src/data/site.ts` |
| Home page (one long page: hero, about, services, featured projects, why us, process, contact) | `src/pages/index.astro` |
| Projects page | `src/pages/projects.astro` |
| Header, footer, contact form, project cards | `src/components/` |
| Brand colours and fonts (taken from the logo) | `src/styles/global.css` (top of file) |
| Logo files | `public/brand/` |

**Photos.** Until real photos are added, the site shows drawings in the brand colours. To add photos:

- Hero, about and "why us" backgrounds: put files in `public/photos/` and fill in `photos` in `src/data/site.ts`.
- A service photo: add `image: '/photos/your-photo.jpg'` to that service.
- A project photo: put it in `public/projects/` and add `image: '/projects/your-photo.jpg'` to that project.

Use landscape JPGs around 2000 px wide, under 500 KB each.

## Run it on your computer (optional)

Needs [Node.js](https://nodejs.org) 22.23 or newer.

```bash
npm install
npm run dev      # open http://localhost:4321
npm run build    # makes the final site in dist/
```

## 1. Put the site on Vercel (one time)

1. Go to <https://vercel.com/signup> and choose **Continue with GitHub** (use the `snoozelord` account).
2. On the dashboard click **Add New… → Project**.
3. Find **altara** in the list and click **Import**. If it isn't listed, click **Adjust GitHub App Permissions** and give Vercel access to the repo.
4. Vercel detects **Astro** by itself. Leave the build settings as they are.
5. Click **Deploy**. After about a minute you get a link like `altara-xxxx.vercel.app`. That is the live site.

From now on, every push to the repo's default branch updates the live site. Pushes to other branches get their own preview link.

## 2. Connect the contact form (one time, free)

1. Go to <https://web3forms.com>, enter `info@altarabuilders.com` (or your own email until that inbox exists) and get the **Access Key**.
2. In Vercel open the project → **Settings → Environment Variables**.
3. Add name `PUBLIC_WEB3FORMS_KEY`, paste the key as the value, and save.
4. Go to **Deployments**, open the menu (⋯) on the latest one and click **Redeploy**.

Until this is done, the form tells visitors to call or email instead.

## 3. Point altarabuilders.com to Vercel (one time)

**In Vercel:** project → **Settings → Domains** → add `altarabuilders.com`. When asked, also add `www.altarabuilders.com` and let it redirect to the main domain. Vercel then shows the DNS records it wants. **Use the exact values Vercel shows you**; the usual ones are:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

**In Hostinger:** hPanel → **Domains** → altarabuilders.com → **DNS / Nameservers** → **DNS records**.

1. Delete any existing **A** record for `@` and any **CNAME** (or A) record for `www`. These point to Hostinger's parking page.
2. Add the two records above.
3. **Do not touch MX or TXT records.** Those are for email (Google Workspace) and must stay.

DNS changes usually work within an hour (sometimes up to 24 hours). Vercel's Domains page turns green and sets up HTTPS on its own.
