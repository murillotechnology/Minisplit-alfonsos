# AGENTS.md - Project Architecture & Instructions (Codex)

## 1. Project Overview
This repository is a modular **Website as a Service (WaaS) Boilerplate** built to rapidly deploy high-converting websites for local businesses in the **United States** and **Latin America**.

The core architectural goal is single-file customization: launching a new client site must require editing only a centralized configuration file.

## 2. Tech Stack
- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS (strict mobile-first responsive design)
- **Icons:** `lucide-react`
- **Hosting Target:** Vercel / Cloudflare Pages

## 3. Core Architecture Rules
1. **Single Source of Truth (`config/siteConfig.ts`):**
   - Store all client-specific data in `config/siteConfig.ts`: business name, tagline, language (`"es"` | `"en"`), phone number, WhatsApp number, physical address, Google Maps embed URL, business hours, brand colors, services list (with optional pricing), project gallery, Google reviews, and SEO metadata.
   - Never hardcode business names, phone numbers, or copy inside UI components.
2. **Subscription & Remote Suspension Gate:**
   - Check the environment variable `NEXT_PUBLIC_SITE_STATUS` (`"active"` | `"suspended"` | `"maintenance"`).
   - When set to `"suspended"`, intercept rendering and display a clean administrative maintenance notice page without deleting client data.
3. **High-Conversion UI Components:**
   - **Sticky Navbar:** Brand title/logo, quick anchor links, and primary CTA button.
   - **Floating Action Button (Bottom-Right):** Configurable based on target market (WhatsApp deep link for LATAM/Hispanic businesses; direct `tel:` / `sms:` button for US contractors).
   - **Hero Section:** High-impact value proposition headline, subheadline, and dual CTAs.
   - **Services Grid:** Clean cards with icon, title, short description, and optional price tag.
   - **Social Proof:** Star rating summary and customer review cards formatted like Google Maps reviews.
   - **Contact & Location:** Lead capture form ready for webhook/email integration + embedded map.
4. **Automated Local SEO:**
   - Dynamically generate `LocalBusiness` Schema.org JSON-LD metadata using the values defined in `config/siteConfig.ts`.

## 4. Coding Standards
- Write clean, strictly typed TypeScript components.
- Keep components modular and lightweight to ensure 95+ Lighthouse performance scores.
- Prioritize mobile viewport layout and touch-friendly button sizes.
