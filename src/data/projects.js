/**
 * Replaceable Demonstration Portfolio Data for Vivek Photography.
 *
 * NOTE: These sample wedding stories illustrate editorial pacing and layout across
 * Tamil Nadu locations. Replace image imports, couple details, and video assets in
 * src/assets/ with verified client photography before publishing live.
 * See ASSETS_GUIDE.md at the project root for full replacement instructions.
 */
import heroBrideImg from '../assets/images/hero-bride.webp';
import heroThaaliImg from '../assets/images/hero-thaali.webp';
import thaaliKnotImg from '../assets/images/thaali-knot.webp';
import heroMaalaiImg from '../assets/images/hero-maalai.webp';
import introBlessingImg from '../assets/images/intro-blessing.webp';
import storyMaduraiImg from '../assets/images/story-madurai.webp';
import storyMaduraiAngleImg from '../assets/images/story-madurai-angle.webp';
import storyChennaiImg from '../assets/images/story-chennai.webp';
import storyCoimbatoreImg from '../assets/images/story-coimbatore.webp';
import storyDindigulImg from '../assets/images/story-dindigul.webp';
import storyTrichyImg from '../assets/images/story-trichy.webp';
import storyKodaikanalImg from '../assets/images/story-kodaikanal.webp';
import storyMaternityImg from '../assets/images/story-maternity.webp';
import storyBabyImg from '../assets/images/story-baby.webp';
import serviceAerialImg from '../assets/images/service-aerial.webp';
import serviceAlbumImg from '../assets/images/service-album.webp';
import detailCoupleOonjalImg from '../assets/images/detail-couple-oonjal.webp';
import detailVerandaLightImg from '../assets/images/detail-veranda-light.webp';
import heroReelVideo from '../assets/videos/hero-reel.mp4';

export const portfolioCategories = [
  'All',
  'Weddings',
  'Engagements',
  'Pre-Wedding',
  'Candid',
  'Maternity',
  'Baby Photography',
  'Wedding Films',
];

export const projectsData = [
  {
    id: '01',
    slug: 'arjun-meera-madurai',
    couple: 'Arjun & Meera',
    location: 'Madurai',
    category: 'Weddings',
    featured: true,
    layoutSpan: 'wide',
    aspectRatio: 'aspect-[16/10]',
    coverImage: storyMaduraiImg,
    alt: 'Sample Madurai wedding oonjal ceremony under carved temple stone pillars in morning sunlight',
    note: 'Morning Muhurtham & Temple Mandapam',
    storyIntro:
      'Set beneath centuries-old carved granite pillars in Madurai, Arjun and Meera’s wedding unfolded slowly—carried by the scent of fresh mallipoo, warm morning light cutting through incense smoke, and elders gathering closely around the oonjal.',
    gallery: [
      {
        src: storyMaduraiImg,
        alt: 'Bride and groom seated on a jasmine-draped wooden oonjal swing in a Madurai temple mandapam',
        caption: 'The Oonjal — Madurai',
        aspect: 'landscape',
      },
      {
        src: storyMaduraiAngleImg,
        alt: 'Three-quarter perspective of elders blessing the couple on the oonjal swing',
        caption: 'Blessings in Morning Light',
        aspect: 'landscape',
      },
      {
        src: heroThaaliImg,
        alt: 'Intimate close-up of the sacred turmeric thaali ceremony',
        caption: 'The Muhurtham Knot',
        aspect: 'landscape',
      },
      {
        src: storyTrichyImg,
        alt: 'Bride hands adorned with marudhaani henna and fresh jasmine flowers over Kanchipuram silk',
        caption: 'Kanchipuram Zari & Mallipoo',
        aspect: 'portrait',
      },
      {
        src: introBlessingImg,
        alt: 'Emotional moment of parents blessing the newlywed couple after the ceremony',
        caption: 'Quiet Tears of Joy',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: '02',
    slug: 'karthik-nithya-chennai',
    couple: 'Karthik & Nithya',
    location: 'Chennai',
    category: 'Candid',
    featured: true,
    layoutSpan: 'tall',
    aspectRatio: 'aspect-[3/4]',
    coverImage: storyChennaiImg,
    alt: 'Sample candid Tamil bride laughing in yellow cotton silk saree during sunlit courtyard haldi in Chennai',
    note: 'Sunlit Courtyard Nalangu',
    storyIntro:
      'Nothing was staged during Karthik and Nithya’s morning nalangu in a quiet Chennai courtyard. Turmeric petals caught the coastal breeze while cousins laughed across carved wooden verandas.',
    gallery: [
      {
        src: storyChennaiImg,
        alt: 'Tamil bride laughing mid-moment during courtyard haldi petals shower',
        caption: 'Morning Haldi Laughter',
        aspect: 'portrait',
      },
      {
        src: heroMaalaiImg,
        alt: 'Bride and groom laughing warmly while exchanging jasmine and rose garlands',
        caption: 'Maalai Matruthal',
        aspect: 'landscape',
      },
      {
        src: detailCoupleOonjalImg,
        alt: 'Couple exchanging affectionate glances during Tamil wedding rituals',
        caption: 'Between the Mantras',
        aspect: 'portrait',
      },
      {
        src: detailVerandaLightImg,
        alt: 'Sunlight streaming across traditional wooden pillars and brass oil lamps',
        caption: 'Courtyard Silence',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: '03',
    slug: 'sanjay-priya-coimbatore',
    couple: 'Sanjay & Priya',
    location: 'Coimbatore',
    category: 'Wedding Films',
    featured: true,
    layoutSpan: 'wide',
    aspectRatio: 'aspect-[16/10]',
    coverImage: storyCoimbatoreImg,
    alt: 'Sample twilight temple mandapam wedding homam ceremony illuminated by brass kuthuvilakku lamps in Coimbatore',
    note: 'Twilight Mandapam Film & Stills',
    hasFilm: true,
    filmVideo: heroReelVideo,
    filmPoster: storyCoimbatoreImg,
    storyIntro:
      'As dusk settled over Coimbatore, rows of brass kuthuvilakku lamps transformed the stone mandapam into warm flickering gold. This story pairs cinema movement with patient stillness around the sacred homam.',
    gallery: [
      {
        src: storyCoimbatoreImg,
        alt: 'Couple and elders seated around sacred homam fire at twilight in a temple mandapam',
        caption: 'Dusk Around the Homam',
        aspect: 'landscape',
      },
      {
        src: thaaliKnotImg,
        alt: 'Over-the-shoulder detail of groom tying the sacred thaali knot by lamplight',
        caption: 'Three Knots by Lamplight',
        aspect: 'landscape',
      },
      {
        src: heroBrideImg,
        alt: 'Bridal portrait in maroon and gold Kanchipuram silk inside temple colonnade',
        caption: 'Kanchipuram Grace',
        aspect: 'landscape',
      },
      {
        src: serviceAlbumImg,
        alt: 'Handcrafted linen layflat album featuring South Indian wedding photographs',
        caption: 'Heirloom Print Story',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: '04',
    slug: 'ashwin-kavya-dindigul',
    couple: 'Ashwin & Kavya',
    location: 'Dindigul',
    category: 'Weddings',
    featured: true,
    layoutSpan: 'medium',
    aspectRatio: 'aspect-[4/5]',
    coverImage: storyDindigulImg,
    alt: 'Sample Tamil heritage courtyard wedding surrounded by Dindigul coconut palms at golden hour',
    note: 'Heritage Courtyard & Coconut Groves',
    storyIntro:
      'Surrounded by swaying coconut palms and terracotta roofs outside Dindigul, two extended families gathered in one ancestral home—turning every veranda into a stage for memory and warmth.',
    gallery: [
      {
        src: serviceAerialImg,
        alt: 'Golden-hour aerial perspective of Tamil heritage courtyard home surrounded by coconut groves',
        caption: 'Ancestral Home from Above',
        aspect: 'landscape',
      },
      {
        src: storyDindigulImg,
        alt: 'Vertical framing of the terracotta-roofed wedding courtyard amidst coconut palms',
        caption: 'Courtyard Canopy',
        aspect: 'portrait',
      },
      {
        src: introBlessingImg,
        alt: 'Mother wiping tears of joy while blessing her daughter and son-in-law',
        caption: 'A Mother’s Blessing',
        aspect: 'portrait',
      },
      {
        src: heroMaalaiImg,
        alt: 'Couple exchanging flower garlands under banana leaf decorations',
        caption: 'Under the Banana Leaves',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: '05',
    slug: 'surya-janani-trichy',
    couple: 'Surya & Janani',
    location: 'Trichy',
    category: 'Engagements',
    featured: true,
    layoutSpan: 'wide-right',
    aspectRatio: 'aspect-[4/3]',
    coverImage: heroMaalaiImg,
    alt: 'Sample Tamil couple laughing in joy while exchanging garlands amidst wooden pillars in Trichy',
    note: 'Nichayathartham & Family Gatherings',
    storyIntro:
      'Before the wedding morning arrives, an engagement in Trichy carries its own gentle electricity—silk sarees folded over wooden benches, jasmine strings braided by aunts, and effortless first smiles.',
    gallery: [
      {
        src: heroMaalaiImg,
        alt: 'Couple smiling joyfully while holding flower garlands',
        caption: 'First Garlands Together',
        aspect: 'landscape',
      },
      {
        src: storyTrichyImg,
        alt: 'Bride holding white jasmine mallipoo over heirloom Kanchipuram saree',
        caption: 'Mallipoo & Gold Bangles',
        aspect: 'portrait',
      },
      {
        src: heroBrideImg,
        alt: 'Portrait of bride in traditional Tamil wedding silk and temple jewellery',
        caption: 'Quiet Stillness',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: '06',
    slug: 'rahul-divya-kodaikanal',
    couple: 'Rahul & Divya',
    location: 'Kodaikanal',
    category: 'Pre-Wedding',
    featured: true,
    layoutSpan: 'full',
    aspectRatio: 'aspect-[16/9] lg:aspect-[16/8.5]',
    coverImage: storyKodaikanalImg,
    alt: 'Sample demonstration South Indian editorial portrait — replace with Kodaikanal pre-wedding landscape photography',
    note: 'Editorial Portrait Story (Demo Frame)',
    storyIntro:
      'Crafted as a quiet breath before wedding week celebrations begin—unhurried editorial portraits shaped around soft dawn light, natural poise, and honest companionship.',
    gallery: [
      {
        src: storyKodaikanalImg,
        alt: 'Editorial demonstration portrait showcasing natural skin tones and soft light',
        caption: 'Quiet Dawn Light',
        aspect: 'landscape',
      },
      {
        src: detailCoupleOonjalImg,
        alt: 'Warm intimate glance between bride and groom',
        caption: 'Unspoken Ease',
        aspect: 'portrait',
      },
      {
        src: detailVerandaLightImg,
        alt: 'Warm morning shafts across wooden heritage veranda',
        caption: 'Morning Atmosphere',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: '07',
    slug: 'vikram-ananya-karaikudi',
    couple: 'Vikram & Ananya',
    location: 'Karaikudi',
    category: 'Maternity',
    featured: false,
    layoutSpan: 'tall',
    aspectRatio: 'aspect-[3/4]',
    coverImage: storyMaternityImg,
    alt: 'Sample demonstration Tamil family courtyard portrait — replace with Karaikudi maternity session photography',
    note: 'Chettinad Courtyard Portraits (Demo Frame)',
    storyIntro:
      'Warm family light inside an ancestral Chettinad veranda—honoring quiet anticipation, handloom silk, and timeless generational warmth.',
    gallery: [
      {
        src: storyMaternityImg,
        alt: 'Emotional Tamil family courtyard portrait in natural morning light',
        caption: 'Quiet Anticipation',
        aspect: 'portrait',
      },
      {
        src: storyTrichyImg,
        alt: 'Detail of handloom silk weave and jasmine strands',
        caption: 'Tactile Silk & Flowers',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: '08',
    slug: 'siddharth-deepika-thanjavur',
    couple: 'Siddharth & Deepika',
    location: 'Thanjavur',
    category: 'Baby Photography',
    featured: false,
    layoutSpan: 'medium',
    aspectRatio: 'aspect-[4/3]',
    coverImage: storyBabyImg,
    alt: 'Sample demonstration Tamil family heirloom detail — replace with Thanjavur baby naming ceremony photography',
    note: 'Thottil & Naming Ceremony (Demo Frame)',
    storyIntro:
      'Gentle natural-light framing celebrating a family’s newest chapter in Thanjavur, capturing tender hands, heirloom textures, and quiet warmth without harsh flash.',
    gallery: [
      {
        src: storyBabyImg,
        alt: 'Warm editorial detail of gold bangles, henna hands, and fresh jasmine flowers',
        caption: 'Tender Details',
        aspect: 'landscape',
      },
      {
        src: serviceAlbumImg,
        alt: 'Open handcrafted linen family keepsake album',
        caption: 'Preserved in Print',
        aspect: 'landscape',
      },
    ],
  },
];

export function getFeaturedProjects() {
  return projectsData.filter((project) => project.featured);
}

export function getProjectBySlug(slug) {
  return projectsData.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug) {
  const idx = projectsData.findIndex((project) => project.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  const prev = projectsData[(idx - 1 + projectsData.length) % projectsData.length];
  const next = projectsData[(idx + 1) % projectsData.length];
  return { prev, next };
}
