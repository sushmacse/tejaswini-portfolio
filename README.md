# Tejaswini Sushma Chamana — Personal Portfolio

A minimal, monochromatic personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Required Asset: Resume PDF

To enable direct downloads from the **Download Resume** buttons (Hero & Footer), place your resume file at:

```
public/Tejaswini_Sushma_Chamana_Resume.pdf
```

Until that file is placed in `public/`, clicking **Download Resume** shows a clear notice instead of downloading a broken file.

## Optional: Contact Form Service

By default, submitting the contact form validates inputs and opens the visitor's default email client with a pre-filled draft addressed to `chamanasushma@gmail.com` (plus a **Copy Message** helper).

To send messages directly from the page using [Formspree](https://formspree.io):

1. Create a `.env` file based on `.env.example`.
2. Set `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id`.
3. Add the same environment variable in your Vercel project settings.

## Deployment (Vercel)

This repository includes `vercel.json` and is ready to deploy on Vercel with default Vite settings:

- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`
