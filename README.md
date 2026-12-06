# CyberSec Roadmap

A 30-week study roadmap from zero knowledge to a first security role. It is a one-page site with 7 phases, weekly topics with checklists and linked free resources, and a progress bar that remembers what you finished.

**Live:** https://cybersec-roadmap-kappa.vercel.app/

| Desktop | Phone |
| --- | --- |
| ![Roadmap phases on desktop](docs/desktop.svg) | ![Roadmap phases on phone](docs/phone.svg) |

## What is in it

- 7 phases: networking and systems, security fundamentals, offensive security, defensive security, tools/cloud/scripting, certifications and specialization, and getting hired (weeks 27 to 30).
- Week by week topics with checkable items and links to public resources (Microsoft Learn, Cloudflare Learning Center, NIST, Wireshark docs and others).
- Progress tracking: ticking items updates the progress bar. It is saved only in your browser (localStorage), there is no account and no server.
- Command palette search, table of contents, smooth scrolling and a terminal-style hero. Built to be readable on a phone.

## Stack

Next.js 15 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, Lenis for smooth scrolling.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

All the roadmap content lives in `lib/data.ts`; components are in `components/`.

The live site is deployed on Vercel from the `main` branch.

## Notes

- The roadmap is a plan I follow and share, not professional career advice. Check each resource yourself.
- Links point to third-party sites and can change over time.
- No automated tests yet. Checked by hand in Chromium on desktop and phone width.

## Author

Ahmed Sobhy, [portfolio](https://ahmedsobhy28.github.io/portfolio-redesign/).

## License

MIT, see [LICENSE](LICENSE).
