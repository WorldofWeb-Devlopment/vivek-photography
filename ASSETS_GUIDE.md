# Vivek Photography — Media & Configuration Replacement Guide

All photography, video, project stories, and contact credentials in this project are modularized so you can replace demonstration assets with your verified client shoots without touching layout or animation code.

---

## 1. Studio Contact & Form Backend (`src/data/siteConfig.js`)

Open `src/data/siteConfig.js` and fill in your live studio values:

- `contact.email` — Studio inbox email (activates `mailto:` links across Footer, Mobile Menu, and Contact page)
- `contact.phone` — Studio phone number (activates `tel:` links)
- `contact.whatsappNumber` — Digits only with country code (e.g. `9198XXXXXXXX`, activates direct WhatsApp enquiry links)
- `contact.instagramHandle` / `contact.instagramUrl` — Official Instagram profile URL
- `formIntegration.endpoint` — Form backend URL (e.g. Formspree, Web3Forms, Basin, Resend, or custom serverless endpoint) so enquiries submit directly over `POST` JSON

When `formIntegration.endpoint` is left empty, the Contact page validates every field client-side and offers a one-click **Copy Enquiry Summary** button rather than showing a false submission confirmation.

---

## 2. Photography Assets (`src/assets/images/`)

Replace any `.webp` file below in `src/assets/images/` using the same filename (recommended WebP format, quality ~82–88) or update imports in `src/data/projects.js`, `src/data/services.js`, and `src/pages/About.jsx`.

| File Path | Recommended Aspect | Used On | Notes |
|---|---|---|---|
| `src/assets/images/hero-bride.webp` | 16:9 Landscape (`1344×756+`) | Hero video poster, Services, About | Traditional Tamil Kanchipuram bride in mandapam |
| `src/assets/images/hero-thaali.webp` | 16:9 Landscape (`1344×756+`) | Project #01 Gallery | Sacred muhurtham thaali ceremony close-up |
| `src/assets/images/thaali-knot.webp` | 16:9 Landscape (`1344×756+`) | Project #03 Gallery | Over-the-shoulder thaali knot detail |
| `src/assets/images/hero-maalai.webp` | 16:9 Landscape (`1344×756+`) | Project #05 Cover, Galleries | Couple laughing during maalai matruthal |
| `src/assets/images/intro-blessing.webp` | 3:4 Portrait (`864×1152+`) | Home Intro Section, Services, Galleries | Parents blessing bride and groom |
| `src/assets/images/story-madurai.webp` | 16:9 Landscape (`1344×756+`) | Project #01 Cover (Madurai), Services | Madurai temple mandapam oonjal ritual |
| `src/assets/images/story-madurai-angle.webp` | 16:9 Landscape (`1344×756+`) | Project #01 Gallery, About | Wide angle Madurai mandapam ceremony |
| `src/assets/images/story-chennai.webp` | 3:4 Portrait (`864×1152+`) | Project #02 Cover (Chennai), Services | Candid courtyard haldi/nalangu portrait |
| `src/assets/images/story-coimbatore.webp` | 16:9 Landscape (`1344×756+`) | Project #03 Cover (Coimbatore), Services | Dusk temple mandapam homam by brass lamps |
| `src/assets/images/story-dindigul.webp` | 4:5 Portrait (`800×1000+`) | Project #04 Cover (Dindigul) | Heritage Tamil coconut-grove courtyard |
| `src/assets/images/story-trichy.webp` | 3:4 Portrait (`864×1152+`) | Project #01/#05/#07 Galleries, Services | Bridal hands with marudhaani, mallipoo & silk |
| `src/assets/images/story-kodaikanal.webp` | 16:9 Landscape (`1280×720+`) | Project #06 Cover (Kodaikanal) | *Demo frame* — swap with Kodaikanal pre-wedding session |
| `src/assets/images/story-maternity.webp` | 4:5 Portrait (`800×1000+`) | Project #07 Cover (Karaikudi), Services | *Demo frame* — swap with authentic maternity shoot |
| `src/assets/images/story-baby.webp` | 4:3 Landscape (`1000×750+`) | Project #08 Cover (Thanjavur), Services | *Demo frame* — swap with authentic thottil/baby shoot |
| `src/assets/images/service-aerial.webp` | 16:9 Landscape (`1344×756+`) | Services (Drone), Project #04 Gallery | Aerial view of heritage mandapam & coconut palms |
| `src/assets/images/service-album.webp` | 4:3 Landscape (`1152×864+`) | Services (Albums), About, Galleries | Open handcrafted linen layflat album |
| `src/assets/images/detail-couple-oonjal.webp` | 4:5 Portrait (`800×1000+`) | Project #02/#06 Galleries | Couple smiling on carved mandapam swing |
| `src/assets/images/detail-veranda-light.webp` | 4:5 Portrait (`800×1000+`) | About Hero, Galleries | *Demo atmosphere* — swap with Vivek portrait behind the lens |

---

## 3. Video Assets (`src/assets/videos/`)

- `src/assets/videos/hero-reel.mp4` — Muted, looping background highlight reel (1280×720 H.264, `yuv420p`, fast-start enabled, recommended under 5 MB). Used in `src/components/Hero.jsx` and the sample film slot in `src/data/projects.js`.

---

## 4. Portfolio & Services Content

- **Projects (`src/data/projects.js`)**: Update couple names, locations, categories, cover images, story introductions, and gallery arrays.
- **Services (`src/data/services.js`)**: Edit service titles, descriptions, highlight bullets, and hover preview images.
- **SEO (`public/sitemap.xml`, `index.html`)**: Update canonical domain URLs once deployed to your custom domain.
