import { asset } from "@/src/lib/assets";
import type { Blog } from "@/src/components/sections/blog/BlogListingSection/BlogListingSection.types";

/**
 * Static blog content for Auralyx. Posts are plain objects, so adding an
 * article means adding one entry to this array (newest first). `content` is
 * HTML and is sanitised before it is rendered.
 */

const AUTHOR = "Dr. Elara Vance";

const img = {
  blog1: asset("/assets/auralyx/blog/blog-1.jpg"),
  blog2: asset("/assets/auralyx/blog/blog-2.jpg"),
  blog3: asset("/assets/auralyx/blog/blog-3.jpg"),
  acne: asset("/assets/auralyx/heroes/acne-hero.jpg"),
  hydra: asset("/assets/auralyx/heroes/hydra_hero.png"),
  tone: asset("/assets/auralyx/heroes/uneven-skin-tone-hero.jpg"),
  aging: asset("/assets/auralyx/heroes/premature-aging-hero.jpg"),
  wrinkles: asset("/assets/auralyx/heroes/wrinkles-hero.jpg"),
  dull: asset("/assets/auralyx/categories/dull-skin.jpg"),
  skin: asset("/assets/auralyx/categories/skin-cat.jpg"),
};

export const blogPosts: Blog[] = [
  {
    id: 1,
    slug: "introducing-auralyx",
    title: "Introducing Auralyx",
    subtitle: "Skin care, made personal.",
    category: "Press",
    image: img.skin,
    bannerImage: img.skin,
    excerpt:
      "Why we built Auralyx around personalised diagnostics, medical-grade treatments and honest advice.",
    readTime: "4 MIN READ",
    author: AUTHOR,
    authorImage: img.blog1,
    publishedAt: "September 2, 2026",
    content: `
      <p>
        Most skin journeys start the same way: a cabinet full of products, a lot of conflicting advice and very little clarity about what your skin actually needs.
        Auralyx was created to replace guesswork with a clear, personal plan.
      </p>

      <h2>Diagnose first, treat second</h2>
      <p>
        Every visit begins with a consultation and a detailed skin analysis. We look at hydration, texture, pigmentation and barrier health before recommending anything, so each treatment has a reason behind it.
      </p>

      <blockquote>
        The best treatment plan is the simplest one that achieves your goal.
      </blockquote>

      <h2>What you can expect</h2>
      <ul>
        <li>A personalised consultation with no pressure to buy.</li>
        <li>Medical-grade treatments for skin, hair and longevity.</li>
        <li>Clear aftercare so results last well beyond the appointment.</li>
      </ul>

      <p>
        We will share practical, evidence-led guidance here on the journal, from everyday routines to what really happens during a treatment.
      </p>
    `,
  },

  {
    id: 2,
    slug: "what-actually-causes-adult-acne",
    title: "What actually causes adult acne",
    subtitle: "and what doesn't.",
    category: "Acne",
    image: img.blog1,
    bannerImage: img.acne,
    excerpt:
      "Acne is not only a teenage problem. Here is what really drives adult breakouts.",
    readTime: "6 MIN READ",
    author: AUTHOR,
    authorImage: img.blog1,
    publishedAt: "August 20, 2026",
    content: `
      <p>
        The idea that acne belongs to adolescence leaves many adults frustrated and confused.
        Adult-onset acne is common, particularly in women in their 30s and 40s, and it behaves differently from teenage breakouts.
      </p>

      <h2>The usual triggers</h2>
      <ul>
        <li><strong>Hormonal shifts</strong> around the menstrual cycle, pregnancy or stopping contraception.</li>
        <li><strong>Chronic stress</strong>, which raises cortisol and can increase oil production.</li>
        <li><strong>Heavy or comedogenic products</strong> that block pores over time.</li>
        <li><strong>Over-cleansing</strong>, which weakens the skin barrier and makes irritation worse.</li>
      </ul>

      <blockquote>
        Acne is not a failure of hygiene. It is a complex response to internal and external stressors.
      </blockquote>

      <h2>What does not cause it</h2>
      <p>
        Dirty skin, a single food or a lack of scrubbing are common myths. Harsh scrubbing usually makes inflamed skin worse.
      </p>

      <h2>A gentler approach</h2>
      <p>
        Adult acne tends to be inflammatory and deep-seated, so a barrier-friendly routine works best: a mild cleanser, a retinoid introduced slowly, a ceramide moisturiser and daily sunscreen.
        Persistent or scarring acne is worth discussing with a clinician.
      </p>

      <figure>
        <img src="${img.acne}" alt="Calm, clear skin after an acne treatment plan" />
        <figcaption>A consistent, gentle routine beats aggressive treatment.</figcaption>
      </figure>
    `,
  },

  {
    id: 3,
    slug: "hydraglass-explained",
    title: "HydraGlass™ explained",
    subtitle: "What one session really does.",
    category: "Glass Skin",
    image: img.blog2,
    bannerImage: img.hydra,
    excerpt:
      "Everything you should know before your first HydraGlass™ treatment.",
    readTime: "5 MIN READ",
    author: AUTHOR,
    authorImage: img.blog2,
    publishedAt: "August 4, 2026",
    content: `
      <p>
        HydraGlass™ is one of our most requested facials because the glow is visible straight away, with no downtime.
      </p>

      <h2>How a session works</h2>
      <ol>
        <li><strong>Cleanse</strong> to lift away oil, makeup and surface debris.</li>
        <li><strong>Exfoliate</strong> gently to smooth texture and refine pores.</li>
        <li><strong>Infuse</strong> hydrating serums into the skin.</li>
        <li><strong>Protect</strong> with a barrier-supporting finish.</li>
      </ol>

      <blockquote>
        Healthy skin begins with a healthy skin barrier.
      </blockquote>

      <h2>What results to expect</h2>
      <p>
        Skin looks plumper, smoother and more luminous immediately after the session, and the effect builds over the following days. A short course keeps results consistent.
      </p>

      <h2>Who it suits</h2>
      <p>
        Most skin types, including dehydrated and sensitive skin. We confirm suitability at your consultation.
      </p>
    `,
  },

  {
    id: 4,
    slug: "treating-pigmentation-safely",
    title: "Treating uneven tone",
    subtitle: "Safely for every skin type.",
    category: "Pigmentation",
    image: img.blog3,
    bannerImage: img.tone,
    excerpt: "Why personalised pigmentation treatment matters.",
    readTime: "6 MIN READ",
    author: AUTHOR,
    authorImage: img.blog3,
    publishedAt: "July 18, 2026",
    content: `
      <p>
        Pigmentation looks simple on the surface, but the cause underneath decides the treatment. Sun damage, hormonal melasma and post-inflammatory marks all respond differently.
      </p>

      <h2>Every skin tone is different</h2>
      <p>
        Melanin behaves differently across skin tones, and aggressive treatment can trigger more pigment instead of less. That is why diagnosis comes before any procedure.
      </p>

      <blockquote>
        Safe treatment is always more important than aggressive treatment.
      </blockquote>

      <h2>What usually helps</h2>
      <ul>
        <li>Daily broad-spectrum SPF 50, every day, all year.</li>
        <li>Brightening actives such as vitamin C, niacinamide and azelaic acid.</li>
        <li>Gentle, well-timed professional treatments chosen for your skin type.</li>
      </ul>

      <p>
        Patience matters: pigment fades over weeks and months, and sun protection keeps it from returning.
      </p>
    `,
  },

  {
    id: 5,
    slug: "sunscreen-the-best-anti-ageing-habit",
    title: "Sunscreen",
    subtitle: "the best anti-ageing habit.",
    category: "Anti-Aging",
    image: img.aging,
    bannerImage: img.aging,
    excerpt:
      "Daily SPF protects against most visible signs of premature ageing. Here is how to use it well.",
    readTime: "5 MIN READ",
    author: AUTHOR,
    authorImage: img.blog1,
    publishedAt: "July 2, 2026",
    content: `
      <p>
        If you only change one thing in your routine, make it daily sunscreen. UV exposure is a leading driver of fine lines, uneven tone and loss of firmness.
      </p>

      <h2>How to choose</h2>
      <ul>
        <li>Look for <strong>broad-spectrum</strong> protection against UVA and UVB.</li>
        <li>Choose <strong>SPF 30 or higher</strong>, and a texture you will actually wear daily.</li>
        <li>Pick a mineral or hybrid formula if your skin is sensitive.</li>
      </ul>

      <h2>How to apply</h2>
      <p>
        Use about two finger-lengths for the face and neck, apply it as the last step of your morning routine, and reapply every two hours when outdoors.
      </p>

      <blockquote>
        The best sunscreen is the one you will wear every single day.
      </blockquote>

      <h2>Common mistakes</h2>
      <p>
        Skipping it on cloudy days, using too little and forgetting the neck and ears are the three we see most often.
      </p>
    `,
  },

  {
    id: 6,
    slug: "retinol-beginners-guide",
    title: "Retinol",
    subtitle: "a beginner's guide.",
    category: "Anti-Aging",
    image: img.wrinkles,
    bannerImage: img.wrinkles,
    excerpt:
      "How to introduce retinol without irritation and what to expect along the way.",
    readTime: "6 MIN READ",
    author: AUTHOR,
    authorImage: img.blog2,
    publishedAt: "June 15, 2026",
    content: `
      <p>
        Retinol is one of the most studied ingredients for smoothing texture and softening fine lines. It is also easy to overuse, so a slow start pays off.
      </p>

      <h2>Start low and slow</h2>
      <ol>
        <li>Begin with a low strength, twice a week, at night.</li>
        <li>Use a pea-sized amount for the whole face.</li>
        <li>Increase to every other night only if your skin stays comfortable.</li>
      </ol>

      <h2>What to expect</h2>
      <p>
        Mild dryness or flaking in the first weeks is common. Pair it with a ceramide moisturiser, and always wear sunscreen in the morning because retinol makes skin more sun-sensitive.
      </p>

      <blockquote>
        Consistency over strength: visible change takes about three months.
      </blockquote>

      <h2>Who should wait</h2>
      <p>
        Retinoids are not recommended during pregnancy or breastfeeding. If you have very sensitive skin or a skin condition, ask a clinician first.
      </p>
    `,
  },

  {
    id: 7,
    slug: "how-to-repair-a-damaged-skin-barrier",
    title: "How to repair",
    subtitle: "a damaged skin barrier.",
    category: "Hydration",
    image: img.dull,
    bannerImage: img.dull,
    excerpt:
      "Tight, stinging or flaky skin often means the barrier is struggling. Here is how to calm it down.",
    readTime: "5 MIN READ",
    author: AUTHOR,
    authorImage: img.blog3,
    publishedAt: "May 28, 2026",
    content: `
      <p>
        The skin barrier keeps moisture in and irritants out. When it is weakened, skin can feel tight, sting when you apply products and look dull or red.
      </p>

      <h2>Signs your barrier is compromised</h2>
      <ul>
        <li>Stinging or burning with products that were fine before.</li>
        <li>Flaking, rough patches and dull tone.</li>
        <li>Sudden breakouts alongside dryness.</li>
      </ul>

      <h2>A simple recovery plan</h2>
      <ol>
        <li><strong>Pause</strong> exfoliating acids, retinoids and scrubs for two to four weeks.</li>
        <li><strong>Cleanse gently</strong> with a creamy, fragrance-free cleanser.</li>
        <li><strong>Moisturise</strong> with ceramides, cholesterol and fatty acids.</li>
        <li><strong>Protect</strong> with sunscreen every morning.</li>
      </ol>

      <blockquote>
        When in doubt, do less. Skin repairs itself when it is left calm.
      </blockquote>

      <p>
        If irritation lasts beyond a few weeks, book a consultation so we can rule out other causes.
      </p>
    `,
  },

  {
    id: 8,
    slug: "what-is-glass-skin",
    title: "What is glass skin",
    subtitle: "and can you really get it?",
    category: "Glass Skin",
    image: img.hydra,
    bannerImage: img.hydra,
    excerpt:
      "Glass skin is about hydration, smoothness and light reflection, not perfection.",
    readTime: "5 MIN READ",
    author: AUTHOR,
    authorImage: img.blog2,
    publishedAt: "May 10, 2026",
    content: `
      <p>
        Glass skin describes a complexion that looks smooth, even and softly reflective. It is less about having no pores and more about well-hydrated, healthy skin.
      </p>

      <h2>The three building blocks</h2>
      <ul>
        <li><strong>Hydration:</strong> water-binding ingredients such as hyaluronic acid and glycerin.</li>
        <li><strong>Smooth texture:</strong> gentle exfoliation and consistent retinoid use.</li>
        <li><strong>Even tone:</strong> daily sunscreen and brightening actives.</li>
      </ul>

      <blockquote>
        Glow comes from healthy skin, not from layering more products.
      </blockquote>

      <h2>A realistic expectation</h2>
      <p>
        Everyone has texture and pores, and that is normal. The goal is skin that looks rested and luminous, and a professional facial can give that a head start.
      </p>
    `,
  },

  {
    id: 9,
    slug: "building-a-simple-skincare-routine",
    title: "Building a simple routine",
    subtitle: "that actually works.",
    category: "Hydration",
    image: img.blog3,
    bannerImage: img.skin,
    excerpt:
      "Four steps are enough for most people. Here is the order to follow, morning and night.",
    readTime: "4 MIN READ",
    author: AUTHOR,
    authorImage: img.blog1,
    publishedAt: "April 22, 2026",
    content: `
      <p>
        A long routine is not a better routine. Most skin concerns respond well to four consistent steps.
      </p>

      <h2>Morning</h2>
      <ol>
        <li>Gentle cleanse, or just rinse with water.</li>
        <li>Antioxidant serum such as vitamin C.</li>
        <li>Light moisturiser.</li>
        <li>Broad-spectrum SPF.</li>
      </ol>

      <h2>Evening</h2>
      <ol>
        <li>Cleanse to remove sunscreen and makeup.</li>
        <li>Treatment step: retinoid or an exfoliating acid, a few nights a week.</li>
        <li>Moisturiser to seal everything in.</li>
      </ol>

      <blockquote>
        Introduce one new product at a time and give it a few weeks.
      </blockquote>

      <p>
        If you are unsure where to start, a skin analysis at Auralyx will point to the few products your skin really needs.
      </p>
    `,
  },

  {
    id: 10,
    slug: "vitamin-c-and-niacinamide",
    title: "Vitamin C and niacinamide",
    subtitle: "can you use them together?",
    category: "Pigmentation",
    image: img.tone,
    bannerImage: img.tone,
    excerpt:
      "Two popular brightening ingredients, and how to layer them without irritation.",
    readTime: "4 MIN READ",
    author: AUTHOR,
    authorImage: img.blog3,
    publishedAt: "April 5, 2026",
    content: `
      <p>
        Vitamin C and niacinamide are two of the most reliable ingredients for dullness and uneven tone. The old advice that they cancel each other out is largely a myth for modern formulas.
      </p>

      <h2>How to use them together</h2>
      <ul>
        <li>Apply vitamin C in the morning, under sunscreen.</li>
        <li>Use niacinamide morning or night, whichever your skin tolerates.</li>
        <li>If your skin feels sensitive, split them: vitamin C by day, niacinamide at night.</li>
      </ul>

      <h2>What to expect</h2>
      <p>
        Brighter, more even skin typically becomes visible after eight to twelve weeks of daily use, with sunscreen protecting the progress.
      </p>

      <blockquote>
        Brightening is a marathon. Sun protection keeps you from running backwards.
      </blockquote>
    `,
  },
];
