# Invitation Luxury

Premium digital wedding invitations. Couples choose a template, personalise it in a live editor, pay through Stripe, and get a published invitation website with private guest links.

**Live site:** https://invitation.luxury (hosted on Vercel)

The interface is French-first, with an English toggle on the marketing pages.

---

## What it does

| Feature | Description |
|---|---|
| Template gallery | 3 interactive invitation templates and 4 printable Save-the-Date designs |
| Live editor (`/design`) | Edit names, date, venue (Google Places search), schedule, dress code, gifts, RSVP settings, restaurants and FAQ, with a phone-sized live preview |
| Checkout | Stripe Checkout in EUR. A paid order publishes the invitation |
| Published invitation | Served at `invitation.luxury/{slug}` or `{slug}.invitation.luxury` |
| Accounts & dashboard | Register or log in, see your invitations, add guests and copy each guest's private link (`/{slug}/g/{token}`) |
| Save-the-Date studio | Customise a card and export it as a PDF |
| Reviews | Customers can submit reviews, which appear on the home page and `/reviews` |

### Plans (`src/lib/plans.ts`)

| Plan | Price | Notes |
|---|---|---|
| Save the Date | €75 | Printable PDF card |
| Essential | €175 | Template + your details, RSVP, 2 languages |
| Premium | €575 | Redesigned template, custom media and music |
| Excellence | €975 | Fully bespoke, concierge intake (`/design/custom`) |

---

## Tech stack

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS 3, Material Tailwind, Framer Motion, local fonts via `next/font`
- **Database:** MongoDB (official `mongodb` driver), database name `wedding_app`
- **Payments:** Stripe Checkout + webhook
- **Auth:** custom signed session cookie (HMAC-SHA256) with PBKDF2 password hashing
- **Maps:** Google Maps / Places (`@react-google-maps/api`)
- **RSVP delivery:** Web3Forms / FormSubmit, called from the invitation page
- **Hosting:** Vercel

---

## Getting started

### Requirements
- Node.js 18.17 or newer
- A MongoDB database (MongoDB Atlas free tier works)
- A Stripe account (use **test** keys for development)

### 1. Install
```bash
npm install
```

### 2. Configure environment variables
Copy the example file and fill in real values:
```bash
cp .env.example .env.local
```

| Variable | Required | Purpose |
|---|---|---|
| `MONGODB_URI` | Yes | MongoDB connection string. From Atlas → Database → Connect → Drivers; replace every `<…>` placeholder |
| `AUTH_SECRET` | Yes | Long random string used to sign login sessions |
| `STRIPE_SECRET_KEY` | Yes | Stripe secret key (`sk_test_…` locally, `sk_live_…` in production) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Yes | Stripe publishable key |
| `STRIPE_WEBHOOK_SECRET` | Yes in production | Signing secret of the Stripe webhook endpoint |
| `NEXT_PUBLIC_APP_URL` | Yes | Public site URL, e.g. `https://invitation.luxury` (Stripe redirects here after payment) |
| `NEXT_PUBLIC_BASE_DOMAIN` | Yes | Domain used for invitation subdomains, e.g. `invitation.luxury` |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Optional | Enables venue search in the editor |

> Never commit `.env.local`. It is git-ignored on purpose.

If `MONGODB_URI` is missing or still contains placeholders, the server logs a clear error, and customers see a generic "payment temporarily unavailable" message at checkout.

### 3. Run
```bash
npm run dev
```
Open http://localhost:3000.

To test an invitation subdomain locally, open `http://{slug}.localhost:3000`.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (Next.js rules) |

There is no automated test suite yet.

---

## Project structure

```
src/
├── middleware.ts             # Routes /{slug} and {slug}.domain to /invite/{slug}
├── app/
│   ├── page.tsx              # Home page (marketing sections)
│   ├── templates/            # Gallery + template detail / Save-the-Date studio
│   ├── design/               # Live editor; design/custom = Excellence intake
│   ├── checkout/             # Order summary → Stripe, and the success page
│   ├── dashboard/            # Invitations and guest management
│   ├── login/                # Login / register
│   ├── invite/[slug]/        # Renders a published invitation (+ /g/[token] for guests)
│   └── api/                  # Backend routes (see below)
├── components/               # Navbar, footer, EditorPanel, galleries, pricing, etc.
├── lib/                      # mongodb, auth, stripe, plans, fonts, language context
├── data/templates.ts         # Template and Save-the-Date catalogue
└── templates-source/         # Template HTML used for published invitations
public/
├── demos/                    # Template previews, assets and invitation-engine.js
├── fonts/  image/            # Static assets
```

### How a published invitation is built
1. `src/middleware.ts` rewrites `/{slug}` (or a subdomain) to `/invite/{slug}`.
2. The route loads the invitation from MongoDB (it must be `published`) and reads `src/templates-source/{templateId}.html`.
3. The invitation data is injected into the page, and `public/demos/invitation-engine.js` fills in the template.

Template HTML exists in two places: `public/demos/{id}/index.html` (previews) and `src/templates-source/{id}.html` (live pages). Keep them in sync when editing a template.

---

## API routes

| Route | Method | Auth | Purpose |
|---|---|---|---|
| `/api/auth/register` | POST | — | Create account, set session cookie |
| `/api/auth/login` | POST | — | Log in |
| `/api/auth/logout` | POST | — | Clear session |
| `/api/auth/me` | GET | session | Current user |
| `/api/user/invitations` | GET | session | The user's invitations |
| `/api/guests?slug=` | GET / POST | owner | List / add guests for an invitation |
| `/api/rsvp/[token]` | GET / POST | guest token | Read / save a guest's RSVP |
| `/api/stripe/checkout-session` | POST | optional | Save the invitation and create a Stripe Checkout session |
| `/api/stripe/verify` | GET | — | Confirm payment after the Stripe redirect |
| `/api/stripe/webhook` | POST | Stripe signature | Mark the invitation paid and published |
| `/api/reviews` | GET / POST | — | List / submit reviews |

### MongoDB collections (`wedding_app`)
`users` · `invitations` (keyed by `slug`) · `guests` (keyed by `secureToken`, linked by `weddingSlug`) · `rsvps` · `reviews`

---

## Payment flow

1. The editor saves the design in the browser and sends the customer to `/checkout`.
2. `/api/stripe/checkout-session` saves the invitation as **pending** and returns a Stripe Checkout URL.
3. After payment, Stripe redirects to `/checkout/success`, which calls `/api/stripe/verify`.
4. The Stripe webhook (`checkout.session.completed`) also marks the invitation **paid** and **published**.

For local webhook testing, use the [Stripe CLI](https://stripe.com/docs/stripe-cli):
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

---

## Deployment (Vercel)

1. Push to the GitHub repository connected to Vercel.
2. In **Vercel → Project → Settings → Environment Variables**, add every variable from the table above for Production and Preview.
3. In MongoDB Atlas → **Network Access**, allow `0.0.0.0/0`. Vercel has no fixed IP addresses.
4. In Stripe → **Developers → Webhooks**, add `https://invitation.luxury/api/stripe/webhook` with the event `checkout.session.completed`, and copy its signing secret into `STRIPE_WEBHOOK_SECRET`.
5. Redeploy after changing environment variables. `NEXT_PUBLIC_*` values are built into the app at build time.
6. For subdomain invitations, add a wildcard domain `*.invitation.luxury` in Vercel → Domains.

---

## Known limitations

- RSVPs from invitation pages are sent by email (Web3Forms/FormSubmit) and are not yet saved to the dashboard.
- The editor's colour, font and media settings are stored but not yet applied to published templates.
- Published invitations can't be edited after payment.
- The Premium purchase path and the Excellence intake form are not fully connected.

---

## Credits & license

Built on the [Material Tailwind Event](https://www.creative-tim.com/) template by Creative Tim (MIT). See [LICENSE.md](LICENSE.md).
