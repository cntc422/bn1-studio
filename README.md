# BN1 Studio — Application Shell (Milestone 1)

A desktop-style application shell for a professional apparel customization
platform, built with Next.js, TypeScript, Tailwind CSS, Framer Motion,
Zustand, and React Query. This milestone delivers the full interface and
architecture — no 3D rendering, artwork upload, or Shopify integration yet.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 — the app is full-screen and does not scroll.

```bash
npm run build    # production build
npm run typecheck
```

## Layout

- **Top header** — wordmark, global search, notifications, help, settings,
  user menu, cart, app version.
- **Left sidebar** — collapsible product catalog with category and search
  filters, grouped into Apparel / Headwear / Accessories.
- **Center workspace** — floating toolbar + a wireframe "3D Garment Viewer"
  placeholder with HUD-style corner brackets and an axis gizmo, reserving the
  space where the Three.js engine will render in Milestone 2.
- **Right sidebar** — Artwork Controls (upload, print location, layers,
  position/scale/rotation/opacity, mirror — all present but disabled),
  garment color, size, quantity, price, and Add to Cart.
- **Status bar** — selected product/color/size, zoom, render status,
  connection status, app version.

## Structure

```
app/                       Next.js app router entry, layout, providers
components/
  layout/                  AppLayout, TopNavigation, StatusBar
  sidebar/                 Sidebar, ProductList, ProductCard, SearchBar
  workspace/                Workspace, Toolbar, ViewerPlaceholder
  right-sidebar/            RightSidebar, ArtworkPanel, ColorPicker,
                             SizeSelector, QuantitySelector
  menus/                    NotificationMenu, SettingsMenu, UserMenu, CartButton
  ui/                       GlassPanel, IconButton, Toggle, SliderField
store/useAppStore.ts        Zustand store (selection, panels, workspace, status)
lib/data.ts                 Product, color, size, and print-location reference data
lib/utils.ts                cn() and formatCurrency() helpers
types/index.ts               Shared TypeScript types
```

## Design system

- **Palette** — near-black void background, glass panels, a brass/champagne
  accent for primary actions and selection state, an ice-teal accent for
  system/engine status.
- **Type** — Space Grotesk (display), Inter (body), JetBrains Mono (data,
  prices, coordinates, status readouts).
- **Motion** — Framer Motion powers panel collapse/expand, menu transitions,
  hover/press feedback, and loading skeletons in the product list.

## Live now — 2D print-on-photo compositor

Per your product photos being flat photography rather than 3D meshes, the
center workspace currently runs a **2D compositor**
(`components/customizer/GarmentCanvas.tsx`) instead of the 3D engine below.
It takes your real garment photo, warps the customer's uploaded artwork into
a hand-calibrated print zone, and blends it with the photo's own wrinkle/fold
shading so it reads as printed fabric rather than a flat sticker.

```
components/customizer/
  GarmentCanvas.tsx     Garment photo + warped, shaded artwork layer

components/right-sidebar/
  ArtworkDropzone.tsx    Real upload (drag/drop or click), replaces the old disabled control
  ArtworkPanel.tsx        Print location, layers, and live transform sliders — now functional

lib/
  printZones.ts   Per-product/view calibrated print quad + photo + shading-map paths
  perspective.ts   CSS matrix() math that warps artwork into a quad (see note below)

hooks/
  useElementSize.ts   Tracks the canvas's rendered pixel size (ResizeObserver)

public/garments/heavyweight-tee/
  front.jpg, back.jpg              Your uploaded photos
  front-shading.png, back-shading.png   Precomputed multiply-blend shading maps
```

**Only `heavyweight-tee` is wired up.** `front.jpg`/`front-shading.png` come
from a photo I confirmed by inspection and calibrated precisely.
`back.jpg`/`back-shading.png` are assumed to be the matching tee back photo
(same upload session, paired naming) with an *estimated* — not
photo-measured — print quad; nudge the `back` quad in `lib/printZones.ts` if
it doesn't line up once you check it. Every other product shows a "no
reference photo yet" state until you add a calibrated entry for it.

**Adding a new product:** drop `<view>.jpg` in
`public/garments/<product-id>/`, generate its shading map (multiply layer,
`gray/mean` clipped — see the git history / ask me to regenerate one), eyeball
the print-safe quad's four corners as fractions (0–1) of the image, and add
an entry to `PRINT_ZONES` in `lib/printZones.ts`. No other code changes
needed — `ArtworkPanel`'s print-location buttons and `GarmentCanvas` both key
off that config.

**On the math:** the warp is a 3-point affine fit (`lib/perspective.ts`), not
a full 4-point perspective homography — CSS's 2D `matrix()` only has 6
degrees of freedom. The container is clipped to the *exact* 4-point quad via
`clip-path`, so this is invisible at the visible boundary; it only slightly
approximates the interior warp, which is a non-issue for a quad this mild.

## Also included — 3D rendering engine (not currently mounted)

The center workspace now renders a real Three.js / React Three Fiber scene
(`components/GarmentViewer/CanvasScene.tsx`) instead of the flat Milestone 1
placeholder.

```
components/GarmentViewer/
  CanvasScene.tsx          Canvas, camera, tone mapping (ACES Filmic), fog
  GarmentLoader.tsx         Resolves product -> GLB, loads, centers, tints, fades in
  GarmentErrorBoundary.tsx  Catches GLTF load failures
  GarmentPlaceholderMesh.tsx  In-canvas fallback for missing/failed models
  CameraControls.tsx        OrbitControls, clamped zoom, synced to the toolbar
  StudioLighting.tsx        Key/fill/rim lights + HDR environment + ground bounce
  GroundShadow.tsx          Soft contact shadow under the garment
  LoadingOverlay.tsx        HTML spinner shown while a GLB is fetching

engine/
  AssetLoader.ts    Product -> GLB path map, preload/release helpers
  MaterialEngine.ts  Builds/updates PBR (MeshPhysicalMaterial) garment materials
  LightingEngine.ts  Declarative studio lighting rig config
  CameraEngine.ts    Framing defaults + zoom% <-> camera-distance conversion

hooks/
  useGarment.ts             Active product -> model path + missing-model flag
  useLighting.ts             Exposes the lighting rig to scene components
  useMaterials.ts             Active garment color -> GarmentMaterialParams
  useArtworkProjection.ts     Stub only — reserved for Milestone 3 decal work
```

### ⚠️ No GLB models are included

`public/models/` is empty except for a README. The loader is fully wired —
picking a product in the sidebar resolves it to `tee.glb`, `hoodie.glb`,
`crewneck.glb`, `polo.glb`, `tank.glb`, or `jersey.glb` via
`engine/AssetLoader.ts` — but until real GLB files are added, the viewer
shows an in-scene "model not yet authored" placeholder and the status bar
reports **Model not found**. See `public/models/README.md` for the exact
filenames and mesh expectations. Products without a Milestone-2 mesh mapping
(Long Sleeve, Hat, Tote, Apron) will need a new entry in
`GARMENT_MODEL_MAP` once a model exists for them.

### HDR environment

Lighting uses drei's `<Environment preset="studio" />`, which fetches a
hosted HDR at runtime rather than bundling a local `.hdr` file — there's no
way to author real HDR light-probe imagery without capturing one, so this
avoids shipping a fake placeholder.

### What's still a stub

Per the milestone brief: no artwork upload, no decal projection, no print
zones. `hooks/useArtworkProjection.ts` and the `ArtworkProjectionHook` type
in `types/index.ts` exist only to pin down the shape of that future work so
Milestone 3 has a stable extension point on both the renderer and the
(still-disabled) `ArtworkPanel` controls.
