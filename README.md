# AutoElite — Car Showroom

Next.js 14 (App Router) + TypeScript + Tailwind CSS car dealership site with:

- 🌍 **Arabic + English** via `next-intl`, default locale **English**, full RTL/LTR switching (`dir="rtl"`/`dir="ltr"` on `<html>`)
- 🌗 **Light / dark mode** via `next-themes` (defaults to dark, toggle in the navbar)
- 🚗 **Interactive 3D car viewer** built with `three.js` / `@react-three/fiber` / `@react-three/drei` — drag to orbit the car on every axis (azimuth 0–360° and elevation from top to bottom), scroll to zoom, plus an auto-rotate toggle
- Responsive, animated marketing sections (hero, inventory grid with filters, services, stats counters, testimonials, contact form, newsletter)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you'll be redirected to `/en` (or `/ar`, based on browser language).

## Project structure

```
src/
  app/[locale]/         # localized routes (layout + page)
  components/           # UI sections (Hero, CarsSection, Contact, ...)
  components/three/      # the 3D viewer (CarModel, CarViewer3D, Car360Modal)
  data/cars.ts           # inventory data (bilingual name/brand/fuel labels)
  i18n/                  # next-intl routing + request config
  messages/{en,ar}.json  # all UI copy, translated
```

## Language & theme

- Switch language with the globe/language button in the navbar — this navigates between `/en/...` and `/ar/...` and flips the page `dir` automatically.
- Switch theme with the sun/moon button — persisted via `next-themes`.
- All copy lives in `src/messages/en.json` and `src/messages/ar.json`. Add a key to both files and read it with `useTranslations()` (client) or `getTranslations()` (server).

## About the 3D car viewer

`src/components/three/CarModel.tsx` renders a **stylised, procedurally-built car** (body, cabin, glass, lights, wheels) out of primitive geometry, tinted per-listing via `color3d` in `src/data/cars.ts`.

**Why not an actual scanned Toyota/BMW/etc. model?** Real manufacturer 3D models are licensed assets, and this environment doesn't have access to 3D-asset marketplaces (Sketchfab, TurboSquid, manufacturer CDNs, etc.) to legally source and bundle one. The viewer itself — camera rig, lighting, full-axis `OrbitControls`, the 360° modal — is fully real and production-ready; only the mesh is a placeholder.

### Swapping in a real GLB/GLTF model

1. Buy/license or create a `.glb` car model and put it at `public/models/your-car.glb`.
2. Replace the body of `CarModel.tsx` with:

   ```tsx
   import { useGLTF } from '@react-three/drei';

   export function CarModel({ color }: { color?: string }) {
     const { scene } = useGLTF('/models/your-car.glb');
     return <primitive object={scene} scale={1} />;
   }

   useGLTF.preload('/models/your-car.glb');
   ```

3. If you want a different model per listing, add a `modelUrl` field to the `Car` type in `src/data/cars.ts` and pass it through to `CarViewer3D` → `CarModel`.

Everything else (orbit on every axis, zoom limits, auto-rotate, the reset-view button, the modal) keeps working unchanged.

## Notes

- Car photos and testimonial avatars use `picsum.photos` placeholders — swap `image` values in `src/data/cars.ts` for real photography.
- WhatsApp/phone numbers are placeholders (`+966 50 000 0000`) — update in `Navbar.tsx`, `Hero`-adjacent components, `Contact.tsx`, `CTA.tsx`, and `FloatingButtons.tsx`.
