# Pet Insurance Quick Decision Tool

A lightweight acquisition-style prototype for [Fetch Pet Insurance](https://www.fetchpet.com.au/) — designed to help pet owners understand likely high-cost health risks **before** entering a quote flow.

## Why this prototype

This tool explores how an **AI-assisted acquisition surface** could work for Fetch:

- **Pre-quote education**: Pet owners see breed-specific vet cost risks in 30 seconds
- **Intent pre-qualification**: Users who complete the flow are more likely to convert
- **SEO alignment**: Targets keywords like "pet insurance comparison", "vet costs Australia", "breed health risks"
- **Conversion**: Clear CTA to Fetch's quote flow

## How to run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech stack

- **Next.js 14** (App Router)
- **Tailwind CSS**
- Static data (no backend) — breed/risk/cost data based on Australia vet cost research

## Structure

```
fetch-bonus-prototype/
├── app/
│   ├── page.tsx          # Main landing (Hero + Input + Result + CTA)
│   ├── layout.tsx        # SEO metadata
│   └── globals.css
├── components/
│   ├── HeroSection.tsx   # "How much could one emergency vet visit cost your pet?"
│   ├── PetInputForm.tsx # Pet type, Breed, Age dropdowns
│   ├── ResultCard.tsx    # Breed-specific risks + cost ranges (AUD)
│   └── CTASection.tsx    # CTA → fetchpet.com.au
├── data/
│   └── pet-risk-data.ts  # 10 dog breeds, 6 cat breeds — Australia vet costs
└── README.md
```

## Data sources

Breed risk and cost data is based on:

- Australian pet insurance and vet cost research (2024)
- Common conditions by breed (e.g. Labrador ACL, Golden Retriever hip dysplasia)
- Typical vet costs in AUD (e.g. ACL surgery $3–4k, hip replacement $5–6k)

## Deployment

Deploy to Vercel for a live demo:

```bash
vercel
```

## License

MIT — built as a bonus prototype for Fetch AI Growth Engineer (Acquisition) role.
