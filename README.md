# Mensch Group website

Plain HTML/CSS site hosted on Netlify. No build step: Netlify serves this folder as-is.

Code lives at https://github.com/Mensch-Group/mensch-group-website (public, owned by the
Mensch-Group GitHub organization). Every push to `main` deploys automatically on Netlify.
The repo is public because Netlify's free plan can't deploy private organization repos;
everything in it is already visible on the live site, so never commit passwords or keys.

## Pages

| File | Page |
|---|---|
| `index.html` | One-page home: coverage, story, how we work, states, inquiry form, FAQ |
| `thanks.html` | Shown after the inquiry form is submitted |
| `privacy.html` | Privacy policy (draft — needs review before launch) |
| `404.html` | Page not found |

The design comes from the Mensch Group design concept (`mensch-group (1).artifact`,
kept out of Git by `.gitignore`). Brand colors are in the `:root` blocks of
`css/styles.css`; the logo is `images/mensch-logo.png`.

When you change `css/styles.css` or `js/main.js`, bump the `?v=` number where the
pages link to them so browsers load the new copy.

## Still to do

- Logo: swap `images/mensch-logo.png` for a higher-resolution or SVG version from the brand book (in navy #212A39) when it's ready

## Quote form

The inquiry form on `index.html` uses Netlify Forms. Submissions appear in Netlify under
**Forms → quote**. Turn on email notifications in Netlify's form settings so new
leads go straight to the agency inbox.

## Client reviews

The "What clients say" cards in `index.html` are added by hand from Google. To add one, copy
a review `<article>` and keep the client's exact wording (use "…" where text is cut).

## Run locally

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.

## Google / SEO

Already set up:

- Unique title and description on every page, plus canonical URLs and link-preview (Open Graph) tags
- `InsuranceAgency` business info in `index.html` that Google reads (phone, states served, coverage types)
- `sitemap.xml` and `robots.txt`. The thanks and 404 pages are hidden from Google.

After launch (the site is live at https://menschgroupwi.com):

1. **Google Search Console** (search.google.com/search-console): the domain verification TXT record is already in DNS. In Search Console, open the `menschgroupwi.com` property, go to **Sitemaps** and submit `sitemap.xml`, then use **URL Inspection** on `https://menschgroupwi.com/` and click **Request indexing**. A new site usually shows up within a few days to two weeks.
2. **Google Business Profile** (business.google.com): this has the biggest effect on showing up in "insurance agent near me" searches and on Maps. Category: *Insurance agency*. Use the exact same name, phone, and address as the website.
3. **Reviews**: ask happy clients to leave a Google review. Reviews strongly affect local rankings.
4. **Listings**: use the same name, address, and phone on Yelp, Facebook, LinkedIn, the BBB, and each carrier's "find an agent" page.
5. **Share image** (optional): add a 1200×630 `og-image.png` so links shared by text or on Facebook show a picture, then add `<meta property="og:image" content="https://menschgroupwi.com/og-image.png">` to each page.
