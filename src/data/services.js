/**
 * Studio Services offered by Vivek Photography.
 * Images map to replaceable asset imports resolved once media optimization completes.
 */
import heroBrideImg from '../assets/images/hero-bride.webp';
import heroMaalaiImg from '../assets/images/hero-maalai.webp';
import heroThaaliImg from '../assets/images/hero-thaali.webp';
import introBlessingImg from '../assets/images/intro-blessing.webp';
import storyMaduraiImg from '../assets/images/story-madurai.webp';
import storyChennaiImg from '../assets/images/story-chennai.webp';
import storyCoimbatoreImg from '../assets/images/story-coimbatore.webp';
import storyTrichyImg from '../assets/images/story-trichy.webp';
import storyKodaikanalImg from '../assets/images/story-kodaikanal.webp';
import storyMaternityImg from '../assets/images/story-maternity.webp';
import storyBabyImg from '../assets/images/story-baby.webp';
import serviceAerialImg from '../assets/images/service-aerial.webp';
import serviceAlbumImg from '../assets/images/service-album.webp';

export const servicesData = [
  {
    id: 'wedding-photography',
    number: '01',
    title: 'Wedding Photography',
    description:
      'Complete multi-day coverage shaped around Tamil wedding rituals, quiet family preparations, and the luminous grandeur of Kanchipuram silk, brass lamps, and temple courtyards.',
    highlights: ['Muhurtham & Nalangu coverage', 'Multi-day celebration storytelling', 'Curated digital gallery'],
    image: storyMaduraiImg,
    alt: 'Tamil wedding oonjal ceremony under carved mandapam pillars in Madurai',
  },
  {
    id: 'candid-photography',
    number: '02',
    title: 'Candid Photography',
    description:
      'Unscripted documentary frames observing the quiet glances, laughter between cousins, and heartfelt tears of parents without interrupting a single sacred moment.',
    highlights: ['Observational documentary approach', 'Natural Indian skin tones', 'Unposed emotional moments'],
    image: storyChennaiImg,
    alt: 'Candid laughter of a Tamil bride during morning haldi ritual in Chennai',
  },
  {
    id: 'traditional-photography',
    number: '03',
    title: 'Traditional Photography',
    description:
      'Respectful, timeless documentation of every Vedic and cultural ritual alongside dignified portraits honoring elders, relatives, and generational bonds.',
    highlights: ['Complete ritual sequence', 'Family & elder portraits', 'Balanced ceremonial lighting'],
    image: introBlessingImg,
    alt: 'Parents affectionately blessing a Tamil bride and groom in traditional wedding attire',
  },
  {
    id: 'cinematic-wedding-films',
    number: '04',
    title: 'Cinematic Wedding Films',
    description:
      'Story-driven wedding cinema blending ambient nadaswaram resonance, spoken vows and family blessings with atmospheric handheld movement and natural film-grade color.',
    highlights: ['Highlight film & full ceremony edit', 'Ambient ceremony sound capture', 'Editorial color grading'],
    image: storyCoimbatoreImg,
    alt: 'Cinematic wedding couple portrait inside an evening Tamil wedding venue in Coimbatore',
  },
  {
    id: 'pre-wedding-shoots',
    number: '05',
    title: 'Pre-Wedding Shoots',
    description:
      'Unhurried portrait sessions across Tamil Nadu landscapes—from misty Kodaikanal pine trails and Chettinad heritage colonnades to quiet coastal mornings.',
    highlights: ['Location & wardrobe guidance', 'Golden-hour editorial pacing', 'Authentic relaxed chemistry'],
    image: storyKodaikanalImg,
    alt: 'Couple walking along a misty Kodaikanal forest landscape at sunrise',
  },
  {
    id: 'engagement-photography',
    number: '06',
    title: 'Engagement Photography',
    description:
      'Documenting nichayathartham ceremonies, ring exchanges, and the warmth of two families coming together over silk, flowers, and shared heritage.',
    highlights: ['Nichayathartham ritual coverage', 'Couple & family portraits', 'Intimate courtyard styling'],
    image: storyTrichyImg,
    alt: 'Tamil engagement nichayathartham ritual in a heritage courtyard in Trichy',
  },
  {
    id: 'maternity-photography',
    number: '07',
    title: 'Maternity Photography',
    description:
      'Serene, tactile portraits celebrating motherhood in soft morning window light, heritage verandas, or quiet natural greenery with understated elegance.',
    highlights: ['Natural light portrait direction', 'Comfort-paced home or heritage sessions', 'Heirloom archival edits'],
    image: storyMaternityImg,
    alt: 'Serene South Indian maternity portrait in natural morning courtyard light',
  },
  {
    id: 'baby-photography',
    number: '08',
    title: 'Baby Photography',
    description:
      'Gentle newborn portraits, traditional thottil cradle rituals, and first naming ceremonies captured softly with patience and zero harsh studio flash.',
    highlights: ['Gentle natural-light approach', 'Thottil & naming ceremonies', 'Family storytelling frames'],
    image: storyBabyImg,
    alt: 'Warm natural-light South Indian baby naming ceremony and thottil portrait',
  },
  {
    id: 'drone-videography',
    number: '09',
    title: 'Drone Videography',
    description:
      'Sweeping aerial perspectives framing temple mandapams, coconut grove wedding pavilions, village processions, and misty hill-station vistas with cinematic restraint.',
    highlights: ['Aerial venue & landscape context', 'Smooth sweeping establishing shots', 'Licensed outdoor flight planning'],
    image: serviceAerialImg,
    alt: 'Aerial view of a South Indian heritage mandapam surrounded by coconut groves',
  },
  {
    id: 'premium-wedding-albums',
    number: '10',
    title: 'Premium Wedding Albums',
    description:
      'Archival layflat fine-art albums sequenced like an art book—handbound linen and silk covers designed to sit on coffee tables for decades to come.',
    highlights: ['Bespoke editorial sequence design', 'Archival matte cotton paper', 'Handcrafted linen & keepsake boxes'],
    image: serviceAlbumImg,
    alt: 'Open handcrafted linen-bound wedding photo album resting on natural wood',
  },
];

// Keep hero assets referenced cleanly for preloading helpers if needed
export const heroPreviewAssets = [heroBrideImg, heroThaaliImg, heroMaalaiImg];
