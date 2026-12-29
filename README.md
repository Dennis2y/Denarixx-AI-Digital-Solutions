# DENARIXX Technology

### Artificial Intelligence · Research · Software Engineering

[![Website](https://img.shields.io/badge/Website-denarixxai.com-BF953F?style=for-the-badge)](https://www.denarixxai.com/)
[![NVIDIA Inception](https://img.shields.io/badge/NVIDIA-Inception_Member-76B900?style=for-the-badge)](https://www.nvidia.com/en-us/startups/)

## Overview

DENARIXX Technology is an independent German technology
business focused on artificial intelligence research,
software engineering, intelligent systems and technological
innovation.

Founded by Dennis Charles, DENARIXX Technology is based
in Buchholz in der Nordheide, Germany.

Our mission is to research and develop intelligent
technologies that contribute to scientific progress,
human capabilities and sustainable technological innovation.

**Official website:** https://www.denarixxai.com/

## NVIDIA Inception Membership

<p align="left">
  <a href="https://www.nvidia.com/en-us/startups/">
    <img
      src="client/public/assets/nvidia-inception-program-badge-rgb-for-screen.svg"
      alt="NVIDIA Inception Program membership badge"
      width="250"
    />
  </a>
</p>

DENARIXX Technology is a member of NVIDIA Inception,
a global program supporting technology startups through
technical resources, accelerated computing opportunities
and industry connections.

Membership does not imply NVIDIA endorsement, investment
or sponsorship.

## Research and Technology Focus

- Artificial intelligence and foundation model research
- Multilingual and multimodal intelligence
- Scientific computing and physics-informed AI
- Computer vision and intelligent perception
- Robotics and autonomous systems
- Software engineering and intelligent infrastructure
- Automation and advanced digital technologies

Confidential research implementations, proprietary models,
datasets and experimental infrastructure are maintained
separately from this public website repository.

## About This Repository

This repository contains the official DENARIXX Technology
corporate website and its supporting web infrastructure.

The website includes:

- Responsive corporate website
- Research and technology presentation
- Multilingual interface
- NVIDIA Inception membership integration
- AI-powered website assistant
- Company contact directory
- Contact form and email integration
- Progressive Web App functionality
- Legal and privacy information

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript |
| Build system | Vite |
| Styling | Tailwind CSS |
| UI components | Radix UI |
| Animations | Framer Motion |
| Routing | Wouter |
| Backend | Node.js, Express |
| Validation | Zod |
| Database tooling | PostgreSQL, Drizzle ORM |
| AI integration | Google Gemini |
| Email integration | Resend |
| Deployment | Cloudflare Pages, Vercel |
| Package manager | pnpm |

## Project Structure

```text
.
├── api/                  # Vercel API functions
├── client/
│   ├── public/           # Public assets and media
│   └── src/
│       ├── components/   # Reusable UI components
│       ├── hooks/        # React hooks
│       ├── lib/          # Utilities and translations
│       └── pages/        # Website pages
├── functions/            # Cloudflare Pages Functions
├── server/               # Express backend
├── shared/               # Shared schemas and contracts
├── script/               # Build tooling
├── package.json
├── pnpm-lock.yaml
└── README.md
```

## Internationalization

The website supports ten languages:

| Language | Code |
|---|---|
| English | en |
| German | de |
| French | fr |
| Spanish | es |
| Italian | it |
| Portuguese | pt |
| Dutch | nl |
| Turkish | tr |
| Arabic | ar |
| Chinese | zh |

Arabic uses right-to-left layout support.

Translations are maintained centrally in:

`client/src/lib/translations.ts`

## Local Development

### Prerequisites

- Node.js 20 or later
- pnpm 10
- Git

### Installation

```bash
git clone https://github.com/Dennis2y/Denarixx-AI-Digital-Solutions.git
cd Denarixx-AI-Digital-Solutions
pnpm install --frozen-lockfile
```

### Development Server

```bash
pnpm run dev
```

### TypeScript Validation

```bash
pnpm run check
```

### Production Build

```bash
pnpm run build
```

### Frontend Preview

```bash
pnpm exec vite preview --host 127.0.0.1 --port 4174 --strictPort
```

Open http://127.0.0.1:4174/

The frontend preview does not provide production API
functionality. On macOS, the Express development server
may require adjustment of its socket reuse configuration.

## Environment Variables

Configure server-side credentials securely in the
appropriate hosting environment.

| Variable | Purpose |
|---|---|
| GEMINI_API_KEY | AI website assistant |
| RESEND_API_KEY | Contact form email delivery |
| RESEND_FROM_EMAIL | Verified email sender |
| PORT | Express server port |

Never commit credentials, API keys, passwords or private
environment files to this repository.

## Deployment

The website includes configurations for Cloudflare Pages
and Vercel.

Production build command:

```bash
pnpm run build
```

Frontend build output:

```text
dist/public
```

| Platform | Static site | API functions | Settings |
|---|---|---|---|
| Cloudflare Pages | `dist/public` | `functions/api/` | Set in the Cloudflare dashboard |
| Vercel | `dist/public` | `api/` | Read from `vercel.json` |

Relative imports in `api/` need a `.js` extension, because
Vercel runs those files as native ES modules.

All production changes should pass TypeScript validation,
production compilation, responsive layout verification
and deployment checks before release.

### Backend Considerations

The Cloudflare and Vercel contact functions share
`shared/contact-delivery.ts`, which sends email through Resend.
Email delivery requires valid provider credentials and
a verified sending identity.

The standalone Express contact endpoint currently uses
in-memory storage and is not a durable production message
storage solution.

API functionality differs between hosting platforms.
Verify contact delivery and AI assistant functionality
on the intended production deployment.

## Security and Privacy

- Keep credentials outside version control.
- Validate incoming API requests.
- Protect personal and confidential information.
- Review dependencies and deployment configurations.
- Avoid exposing proprietary research assets.
- Verify contact form delivery before production releases.

## Company Contacts

| Area | Email |
|---|---|
| General Enquiries | [contact@denarixxai.com](mailto:contact@denarixxai.com) |
| Executive Office | [dennis@denarixxai.com](mailto:dennis@denarixxai.com) |
| Research & Development | [research@denarixxai.com](mailto:research@denarixxai.com) |
| Technical Support | [support@denarixxai.com](mailto:support@denarixxai.com) |
| Strategic Partnerships | [partnerships@denarixxai.com](mailto:partnerships@denarixxai.com) |

## Company Information

**DENARIXX Technology**

Founder & CEO: Dennis Charles

Software and AI Engineer

Buchholz in der Nordheide, Germany

Website: https://www.denarixxai.com/

## Intellectual Property and Branding

DENARIXX Technology branding, company identity and
proprietary research are distinct from the website's
software dependencies and third-party components.

NVIDIA and other third-party trademarks belong to their
respective owners.

The package metadata currently declares an MIT license.
Repository-wide licensing and asset permissions should
be confirmed before redistribution.

---

**DENARIXX Technology**

Research. Engineering. Innovation.
