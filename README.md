# Triple A Healthcare — Landing Page

Static landing page for **Triple A Healthcare**, the umbrella brand of **Triple A Dental** and **The Ivory Aesthetics** (Uttara Sector 11, Dhaka).

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and English default copy |
| `styles.css` | Design (Dental blue `#1D6FA5`, Ivory gold `#B58D5D`), mobile-first |
| `app.js` | EN / বাংলা toggle, clinic filter tabs, WhatsApp booking builder, Bangla copy |
| `assets/triple-a-dental-logo.png` | Official Triple A Dental logo (blue "AAA Dental") |
| `assets/ivory-aesthetics-logo.png` | The Ivory Aesthetics compact badge logo |

## Features

- **EN / বাংলা** toggle switches all headings, body copy, services, steps and the WhatsApp booking message.
- **Clinic tabs** (All Clinics / Triple A Dental / The Ivory Aesthetics) filter the services and branches shown.
- **Hero** with both logos, WhatsApp booking button (01707-635577) and the daytime slot highlight (12:00 PM – 5:00 PM).
- **Locations & hours**: both Sector 11 branches with Google Maps links.
- **WhatsApp booking builder**: name, clinic, branch (The Ivory Aesthetics only allows Road 19), daytime (12–5 PM) or evening (5–10 PM). Opens `https://wa.me/8801707635577?text=...` with the message prefilled in the selected language. Nothing is sent until the visitor presses send in WhatsApp.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or just open `index.html` in a browser.

## Deploy on GitHub Pages

1. Push this folder to the `main` branch of the repository.
2. On GitHub: **Settings → Pages → Build and deployment**.
3. Source: **Deploy from a branch**; Branch: `main`, folder: `/ (root)`. Save.
4. After a minute the site is live at `https://bhuiyanarif18-hue.github.io/triple-a-healthcare/`.

From the command line:

```bash
gh api -X POST repos/bhuiyanarif18-hue/triple-a-healthcare/pages -f "source[branch]=main" -f "source[path]=/"
```

## Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import `bhuiyanarif18-hue/triple-a-healthcare`.
2. Framework preset: **Other**. Leave build command and output directory empty (static files at the root).
3. Click **Deploy**.

Or with the Vercel CLI from this folder: `npx vercel --prod`.

## Pre-launch checklist

- [ ] Confirm closed days (if any) with Arif before adding them; the page only shows hours 12:00 PM – 10:00 PM.
- [ ] Confirm the canonical website domain (tripleadental.com vs tripleahealthcare.grok.me) before adding it to the page or metadata.
- [ ] Confirm The Ivory Aesthetics service list with Nisa.
- [ ] Have a native Bangla speaker check the Bangla text.
- [ ] Test the WhatsApp booking link on a phone (English and Bangla).
- [ ] Get Arif's approval before publishing or sharing the live link.

## Content rules followed

- No prices, no doctor bios, credentials, testimonials or statistics.
- Wording: "comfortable treatment" / "আরামদায়ক চিকিৎসা".
- Brand names: Triple A Healthcare, Triple A Dental, The Ivory Aesthetics.
