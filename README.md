# Website design samples by Value Consult Enterprise

Real projects first, then one working example for each of 17 roles. See them all at **https://valueconsultenterprise.netlify.app/**

## Real projects

Shown with permission. Their websites live in their own repositories; this one holds only the project page and pictures. Never show bank details, close pictures of children or names of people on photos.

| Project | Page | Site |
|---|---|---|
| The Gospel Faith Mission International, House of Praise, Ikeja, Lagos | [`work/house-of-praise`](work/house-of-praise/) | [Open](https://gofamint-hop-website.vercel.app/) |
| SYPAS Consulting, Lagos | [`work/sypas-consulting`](work/sypas-consulting/) | In review with the client. Add the link after launch |

## Samples

| | Role | Folder | Live page |
|---|---|---|---|
| 1 | Web designer | [`01-web-designer`](01-web-designer/) | [Open](https://valueconsultenterprise.netlify.app/01-web-designer/) |
| 2 | Web developer | [`02-web-developer`](02-web-developer/) | [Open](https://valueconsultenterprise.netlify.app/02-web-developer/) |
| 3 | Front-end developer | [`03-front-end-developer`](03-front-end-developer/) | [Open](https://valueconsultenterprise.netlify.app/03-front-end-developer/) |
| 4 | Landing page designer | [`04-landing-page-designer`](04-landing-page-designer/) | [Open](https://valueconsultenterprise.netlify.app/04-landing-page-designer/) |
| 5 | Shopify store designer | [`05-shopify-store-designer`](05-shopify-store-designer/) | [Open](https://valueconsultenterprise.netlify.app/05-shopify-store-designer/) |
| 6 | WordPress designer | [`06-wordpress-designer`](06-wordpress-designer/) | [Open](https://valueconsultenterprise.netlify.app/06-wordpress-designer/) |
| 7 | UI designer | [`07-ui-designer`](07-ui-designer/) | [Open](https://valueconsultenterprise.netlify.app/07-ui-designer/) |
| 8 | UX designer | [`08-ux-designer`](08-ux-designer/) | [Open](https://valueconsultenterprise.netlify.app/08-ux-designer/) |
| 9 | Website redesign specialist | [`09-website-redesign`](09-website-redesign/) | [Open](https://valueconsultenterprise.netlify.app/09-website-redesign/) |
| 10 | Portfolio and personal website designer | [`10-portfolio-website`](10-portfolio-website/) | [Open](https://valueconsultenterprise.netlify.app/10-portfolio-website/) |
| 11 | Small business website designer | [`11-small-business-website`](11-small-business-website/) | [Open](https://valueconsultenterprise.netlify.app/brightnail/) |
| 12 | Booking or restaurant menu page designer | [`12-booking-and-menu-pages`](12-booking-and-menu-pages/) | [Open](https://valueconsultenterprise.netlify.app/ember-and-rice/) |
| 13 | Figma-to-website developer | [`13-figma-to-website`](13-figma-to-website/) | [Open](https://valueconsultenterprise.netlify.app/13-figma-to-website/) |
| 14 | Email template designer | [`14-email-template-designer`](14-email-template-designer/) | [Open](https://valueconsultenterprise.netlify.app/14-email-template-designer/) |
| 15 | Website maintenance and updates | [`15-website-maintenance`](15-website-maintenance/) | [Open](https://valueconsultenterprise.netlify.app/15-website-maintenance/) |
| 16 | Website copywriter | [`16-website-copywriter`](16-website-copywriter/) | [Open](https://valueconsultenterprise.netlify.app/16-website-copywriter/) |
| 17 | Basic SEO setup | [`17-seo-setup`](17-seo-setup/) | [Open](https://valueconsultenterprise.netlify.app/17-seo-setup/) |

## Data services

| Piece | Folder | Live page |
|---|---|---|
| Web dashboard: 8,790 Netflix titles | [`18-data-dashboard`](18-data-dashboard/) | [Open](https://valueconsultenterprise.netlify.app/18-data-dashboard/) |
| Power BI report: online shop sales | [`23-power-bi-dashboard`](23-power-bi-dashboard/) | [Open](https://valueconsultenterprise.netlify.app/23-power-bi-dashboard/) |
| Excel analysis with a written report: online shop sales | [`21-sales-report`](21-sales-report/) | [Open](https://valueconsultenterprise.netlify.app/21-sales-report/) |
| Form that fills a Google Sheet | [`22-google-sheets-form`](22-google-sheets-form/) | [Open](https://valueconsultenterprise.netlify.app/22-google-sheets-form/) |
| Written report: Netflix catalogue | [`20-netflix-report`](20-netflix-report/) | [Open](https://valueconsultenterprise.netlify.app/20-netflix-report/) |
| Machine learning projects from an internship | [`19-internship-projects`](19-internship-projects/) | [Open](https://valueconsultenterprise.netlify.app/19-internship-projects/) |

The Netflix dashboard and report are our own analysis and are not affiliated with Netflix. The internship projects were done during a data analysis internship with Codveda Technologies. The sales report and the Power BI report use [Online Retail](https://doi.org/10.24432/C5BW33) by Daqing Chen, UCI Machine Learning Repository, CC BY 4.0, cleaned and summarised. The bakery in the form is made up.

## Guides

[`guides`](guides/) lists seven digital products. Buyers order by WhatsApp or email, receive account details, pay, and get the files by email. Never put account details on the page. Prices are rounded.

## About the samples

The businesses in the numbered folders, `ember-and-rice`, `wren-and-coil` and `brightnail` are made up, and their forms do not send anything. All photographs are real, free for commercial use, and listed in the `PHOTO-CREDITS.md` file in each folder. `PHOTO-LICENCES.md` records the licence check.

## Changing the name or contact details

They appear in `index.html`, `guides/index.html`, `404.html` and the pages in `work/`. Search for `Value Consult`, `2349012997214`, `+234` and `valueconsultent`. The Shopify and WordPress theme files also carry the business name as their author.

## Legal pages

`privacy/`, `cookies/`, `terms/` and `refunds/` share `site/legal.css` and describe what the site really does. Update them, and the date at the top, before adding analytics, a new form, an embed, a payment method or anything that saves data in the browser. When the privacy notice changes, also change `NOTICE` in `brief/brief.js`.

## Publishing

Netlify publishes this repository’s default branch at https://valueconsultenterprise.netlify.app/ each time something is merged. `netlify.toml` holds its settings. Every publish uses 15 of the free plan’s 300 monthly credits, and the site goes offline when they run out, so group changes into one pull request. Pull request previews do not use publish credits.

The old address, https://valueconsultent.github.io/sample-websites/, is the `gh-pages` branch. Keep `23-power-bi-dashboard/data` there, because Power BI files downloaded earlier load from it.

When a page is added or removed, update `sitemap.xml`.

## Shared design

The front page, `guides`, `work` and `404.html` share `site/site.css` and `site/site.js`. `work/` holds the project pages for the real projects and the three featured samples, styled by `site/project.css`. The Familjen Grotesk font is served from `site/fonts` under the SIL Open Font License. The fonts used by the samples are in `fonts/`, with their licences in `fonts/OFL.txt`. Do not link to Google Fonts from a page here, because it sends visitors' IP addresses to Google. When the front page changes, retake `previews/share.jpg` (1200 by 630), the picture shown when the link is shared.
