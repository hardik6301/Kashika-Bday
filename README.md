# Kashika Birthday Experience

An interactive, frontend-only birthday + Friendship Day adventure for Kashika.

## Stack

- Next.js 15
- Tailwind CSS 4
- Framer Motion
- Lenis
- canvas-confetti

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Passcode

Already set in `src/data/config.ts`:

```ts
passcode: "231402", // 6-digit phone passcode
```

## Assets

- Video showcase: `public/videos/kashika.mp4`
- Photos from `Hathiii/` are copied into `public/images/memories/` (images only — 110 photos)
- Source folder `Hathiii/` is gitignored; regenerate with a copy script if needed

## UI kits (via 21st.dev / shadcn registries)

Magic UI + Aceternity components installed under `src/components/ui/`:
marquee, sparkles-text, confetti, blur-fade, typing-animation, number-ticker, border-beam, meteors, aurora-background, 3d-card, and more.

## Experience flow

Lock → Loading → Birthday → Fake choice → Golden retriever → Passport → Timeline → Memory search → Carousel → Envelope → Letter → Roast meter → Compliments → Quiz → Lucky draw → Cake → Wish jar → Memory wall → Video → Countdown → Final
