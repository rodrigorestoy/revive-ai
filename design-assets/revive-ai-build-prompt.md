# REVIVE AI — Build Prompt for Claude Code / Lovable

## CONTEXT

You have already received:
- `revive-ai-brand-kit.html` — full brand identity (colors, fonts, components, spacing)
- `revive-ai-screens.html` — 9 onboarding + paywall screens designed in Screen Designs

Your job is to build a **production-ready webapp** that replicates those screens exactly and connects them to real functionality.

---

## WHAT YOU ARE BUILDING

**REVIVE AI** is a single-feature AI photo restoration webapp.

**Core loop — one sentence:**
User uploads an old photo (black & white, faded, damaged) → AI delivers the same photo in full HD color, restored, sharp — as if taken in 2026 → User pays to download.

That is the entire product. One feature. Do not add anything else.

---

## TECH STACK

- **Frontend:** React + Tailwind CSS
- **Routing:** React Router v6
- **Payments:** Stripe Checkout (hosted)
- **Image processing:** Replicate API — use model `tencentarc/gfpgan` for face restoration + `multimodalart/stable-diffusion-colorizer` for colorization, or the best available single model on Replicate that handles both restoration + colorization in one call
- **File upload:** react-dropzone
- **Storage:** Cloudinary free tier (upload original + store result)
- **Hosting:** Vercel (deploy-ready from day one)
- **Environment variables:** `.env.local` file, never hardcode keys

---

## DESIGN SYSTEM (from brand kit)

Extract and use these exact values throughout:

```css
/* Colors */
--bg-deep: #0F0A04;
--bg-surface: #1A1208;
--bg-surface2: #2D1F0E;
--bg-surface3: #3D2A12;
--gold: #C9A96E;
--gold-light: #E8D5B0;
--gold-pale: #FAF5EC;
--gold-dark: #8B6340;
--border: rgba(201,169,110,0.15);
--border-active: rgba(201,169,110,0.4);

/* Typography */
--font-display: 'Cormorant', serif;      /* headings, hero */
--font-body: 'DM Sans', sans-serif;      /* body, UI */
--font-mono: 'DM Mono', monospace;       /* labels, badges */

/* Google Fonts import */
@import url('https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,300;0,600;0,700;1,300;1,600&family=DM+Sans:wght@200;300;400;500&family=DM+Mono:wght@400;500&display=swap');
```

**Rules:**
- Background always dark (#0F0A04 or #1A1208). Never white pages.
- No gradients. Flat color surfaces only.
- No box shadows except: `0 0 20px rgba(201,169,110,0.15)` on primary CTA only.
- Border radius: 12px cards, 10px buttons, 8px small elements.
- Every CTA button: full width, 14px DM Sans 500, background #C9A96E, color #1A1208, padding 14px, border-radius 10px.

---

## APP STRUCTURE

```
src/
├── pages/
│   ├── Onboarding.jsx       ← multi-step onboarding flow (screens 1–6)
│   ├── Paywall.jsx          ← paywall screen (screens 7–8)
│   ├── Upload.jsx           ← main app upload screen (screen 9)
│   ├── Result.jsx           ← result / reveal screen (screen 10)
│   └── Success.jsx          ← post-payment confirmation
├── components/
│   ├── ProgressDots.jsx     ← gold pill active, gray dots inactive
│   ├── BeforeAfter.jsx      ← draggable before/after slider
│   ├── PlanCard.jsx         ← pricing plan selector
│   ├── ReviewCard.jsx       ← social proof testimonial card
│   └── UploadZone.jsx       ← drag and drop upload area
├── hooks/
│   ├── useRevive.js         ← Replicate API call logic
│   └── useStripe.js         ← Stripe checkout session
├── lib/
│   ├── replicate.js         ← Replicate API wrapper
│   ├── stripe.js            ← Stripe client setup
│   └── cloudinary.js        ← Cloudinary upload wrapper
├── App.jsx
└── main.jsx
```

---

## PAGE-BY-PAGE SPEC

### /onboarding — Multi-step flow

8 steps total. Use a step state (0–7). Each step renders a different screen. No page reload between steps — pure React state.

**Step 0 — Splash**
- Logo centered, wordmark "REVIVE AI" in Cormorant 700
- Tagline "restore · remember · relive" in DM Mono, muted gold, letter-spacing 0.15em
- Auto-advance to step 1 after 2 seconds
- No buttons

**Step 1 — Hero / Before-After**
- BeforeAfter component: left = grayscale sample photo, right = colorized version
- Use a real sample photo pair (find two matching public domain photos or use placeholder)
- Headline: "See your grandfather in color. For the first time." — Cormorant 700, 28px
- CTA: "See how it works →"

**Step 2 — Upload explainer**
- Icon: upload arrow
- Eyebrow: "STEP ONE" DM Mono
- Headline: "Upload your photo." Cormorant 700 italic 32px
- Body: "Any old photo works — black & white, faded, torn, or damaged."
- CTA: "Next →" outlined

**Step 3 — AI processing explainer**
- Icon: circuit/AI visual
- Eyebrow: "STEP TWO"
- Headline: "Our AI goes to work."
- 3 stat badges: "10 sec", "90%+", "2M+"
- CTA: "Next →"

**Step 4 — Result explainer**
- Sample restored photo (framed, gold border)
- Eyebrow: "STEP THREE"
- Headline: "Download in HD. Keep forever."
- CTA: "Try it free →"

**Step 5 — Social Proof**
- Headline: "2 million memories restored." Cormorant 700 34px
- 3 ReviewCard components (copy from screens)
- CTA: "Start free trial →" → navigates to /paywall

**Steps 6–7 → redirect to /paywall**

---

### /paywall — Plan selection

Two screens tabs or single scroll. Selected plan stored in state.

**Plan options:**

```javascript
const plans = [
  {
    id: 'annual',
    name: 'Annual',
    price: '$39.99',
    period: 'year',
    subtext: '= $3.33 / month · save 83%',
    badge: 'BEST VALUE',
    recommended: true,
    stripePriceId: process.env.REACT_APP_STRIPE_ANNUAL_PRICE_ID
  },
  {
    id: 'monthly',
    name: 'Monthly',
    price: '$19.99',
    period: 'month',
    subtext: null,
    badge: null,
    recommended: false,
    stripePriceId: process.env.REACT_APP_STRIPE_MONTHLY_PRICE_ID
  }
]
```

Default selected: annual.

**Features list (below plans):**
- ✦ Unlimited photo restorations
- ✦ HD color output
- ✦ Download & share instantly

**Primary CTA:** "Start 7-day free trial" → triggers Stripe Checkout session with selected plan.

**Below CTA:** "No credit card required · Cancel anytime" DM Mono 9px muted centered.

**Stripe integration:**
```javascript
// useStripe.js
const createCheckoutSession = async (priceId) => {
  const response = await fetch('/api/create-checkout-session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ priceId })
  });
  const { url } = await response.json();
  window.location.href = url;
};
```

Create `/api/create-checkout-session.js` (Vercel serverless function):
```javascript
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  const { priceId } = req.body;
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_URL}/paywall`,
    trial_period_days: 7,
  });
  res.json({ url: session.url });
}
```

---

### /upload — Main app (post-payment)

Gate this page: check for active Stripe subscription before rendering. If no subscription → redirect to /paywall.

**Layout:**
- Top bar: "REVIVE AI" wordmark + profile icon
- UploadZone component (center):
  - react-dropzone, accepts image/*
  - Dashed gold border 1.5px rgba(201,169,110,0.3)
  - "Upload your photo" Cormorant 600 22px
  - "JPG, PNG or HEIC · Any age, any condition" DM Sans 300 12px muted
  - On drop: upload to Cloudinary, get URL, call Replicate
- "Or try with a sample photo →" link below zone
- Bottom nav: Home (active), History, Settings

**On file upload flow:**
```javascript
// useRevive.js
const restorePhoto = async (imageUrl) => {
  // 1. Upload to Cloudinary, get public URL
  // 2. Call Replicate API with image URL
  // 3. Poll for result (Replicate is async)
  // 4. Return restored image URL
  // 5. Navigate to /result with both URLs
};
```

**Replicate API call:**
```javascript
import Replicate from 'replicate';
const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN });

const output = await replicate.run(
  "tencentarc/gfpgan:9283608cc6b7be6b65a8e44983db012355f829a539ad21d6351c84bcf21d0ef1",
  { input: { img: imageUrl, version: 'v1.4', scale: 2 } }
);
```

Show loading state while processing:
- Full screen dark overlay
- Cormorant italic "Restoring your memory..." animated text
- Subtle gold spinner or progress animation

---

### /result — The reveal

Pass originalUrl and restoredUrl via React Router state or query params.

**Layout:**
- "YOUR PHOTO IS READY" DM Mono gold 10px centered
- BeforeAfter component with both photos (draggable slider)
- Quality badges: "HD · COLOR RESTORED · ENHANCED" DM Mono 9px pills
- Headline: "Ready to share." Cormorant 700 26px
- Two buttons:
  - Primary (gold): "Download HD photo" — triggers direct download of restoredUrl
  - Secondary (outlined): "Restore another photo" → /upload
- Share row: WhatsApp, Instagram, Save to Photos icons

---

### /success — Post-payment

- Gold checkmark icon
- Headline: "You're in." Cormorant 700
- Sub: "Your trial has started. 7 days free, cancel anytime."
- CTA: "Restore your first photo →" → /upload

---

## COMPONENTS SPEC

### BeforeAfter.jsx
```jsx
// Draggable vertical slider
// Left side: original photo (grayscale filter applied via CSS)
// Right side: restored photo (full color)
// Divider: 2px gold line with circular handle
// Touch + mouse drag supported
// Starts at 50% split
```

### ProgressDots.jsx
```jsx
// Props: total (number), current (number)
// Active: gold pill shape (16px wide, 5px tall, border-radius 3px)
// Inactive: small gray circles (5px, opacity 0.25)
// Centered, gap 4px
```

### UploadZone.jsx
```jsx
// react-dropzone wrapper
// Dashed border: 1.5px dashed rgba(201,169,110,0.3)
// Hover state: border-color rgba(201,169,110,0.6)
// Drag active state: background rgba(201,169,110,0.05)
// Shows preview thumbnail after file selected
```

### PlanCard.jsx
```jsx
// Props: plan object, selected (bool), onSelect (fn)
// Recommended: #2D1F0E bg, 1.5px gold border, "BEST VALUE" badge
// Normal: #1A1208 bg, 0.8px muted border
// Selected state: gold checkmark circle right side
```

---

## ENVIRONMENT VARIABLES

```env
# .env.local
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
REACT_APP_STRIPE_MONTHLY_PRICE_ID=price_...
REACT_APP_STRIPE_ANNUAL_PRICE_ID=price_...
REPLICATE_API_TOKEN=r8_...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
NEXT_PUBLIC_URL=https://reviveai.com
```

---

## DEPLOYMENT (Vercel)

```json
// vercel.json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## BUILD ORDER

Build in this exact sequence — do not skip ahead:

1. Set up project with Vite + React + Tailwind. Apply brand tokens as CSS variables globally.
2. Build ProgressDots, BeforeAfter, PlanCard, ReviewCard components.
3. Build Onboarding flow (all 8 steps, step state, transitions).
4. Build Paywall page with plan selection.
5. Connect Stripe: serverless function + checkout session.
6. Build UploadZone + Replicate integration.
7. Build Result page with download.
8. Build Success page.
9. Add route guards (subscription check on /upload and /result).
10. Deploy to Vercel.

---

## IMPORTANT NOTES

- The design in `revive-ai-screens.html` is the source of truth for visual layout. Match it pixel for pixel.
- The brand kit in `revive-ai-brand-kit.html` is the source of truth for all design tokens.
- Do NOT invent new UI patterns. If something isn't in the screens or brand kit, ask before creating.
- Mobile-first. All layouts designed for 390px width (iPhone 14 Pro). Desktop is a stretch goal.
- Keep the product focused. One feature: upload → restore → pay → download. Nothing else in v1.
- Every screen transition should be smooth: 300ms ease opacity fade between onboarding steps.
- The `/result` page is the most emotionally important screen. Make the before/after slider feel premium and satisfying to drag.
