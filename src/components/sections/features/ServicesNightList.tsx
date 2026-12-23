import SpatialCardSlider, { type SpatialCardItem } from "@/components/showcase/SpatialCardSlider";

type Service = { title: string; description?: string; imageSrc?: string; imageAlt?: string };

type ServicesNightListProps = {
  items?: Service[];
  imageSrc?: string;
  imageAlt?: string;
  cta?: { text: string; href: string };
  ariaLabel?: string;
};

const DEFAULT_ITEMS: Service[] = [
  {
    title: "Modern Fusion",
    description: "Innovative culinary creations evaluated by expert food critics.",
    imageSrc: "https://img.b2bpic.net/free-photo/luxury-sushi-platter_23-2151942430.jpg?_wi=2",
    imageAlt: "platter of luxury sushi",
  },
  {
    title: "Classic Steakhouse",
    description: "Prime cuts and aged steaks reviewed for tenderness and flavor.",
    imageSrc: "https://img.b2bpic.net/free-photo/sizzling-steak-dinner-presentation_23-2151950817.jpg",
    imageAlt: "sizzling steak on white plate",
  },
  {
    title: "French Patisserie",
    description: "Artisanal pastries and delicate tarts scored on texture and taste.",
    imageSrc: "https://img.b2bpic.net/free-photo/assortment-gourmet-mini-tarts-with-various-toppings_84443-87326.jpg",
    imageAlt: "gourmet mini tarts with toppings",
  },
  {
    title: "Artisan Pizzeria",
    description: "Wood-fired sourdough pizzas judged on crust and topping balance.",
    imageSrc: "https://img.b2bpic.net/free-photo/baking-delicious-pizza-with-wood-fired-oven_23-2150134253.jpg",
    imageAlt: "pizza baking in wood oven",
  },
  {
    title: "Authentic Tacos",
    description: "Street-style tacos assessed for salsa freshness and handmade tortillas.",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-delicious-tacos-with-avocado_23-2152026865.jpg",
    imageAlt: "beef tacos with avocado slices",
  },
];

const ServicesNightList = ({
  items = DEFAULT_ITEMS,
  imageSrc = "https://img.b2bpic.net/free-photo/close-up-male-chef-s-hand-holding-roasted-beef-dish-hand_23-2147863780.jpg",
  imageAlt = "Close-up of male chef's hand holding roasted beef dish in hand",
  cta,
  ariaLabel = "Featured Dining",
}: ServicesNightListProps) => {
  const cardItems: SpatialCardItem[] = items.map((item) => ({
    title: item.title,
    description: item.description,
    imageSrc: item.imageSrc || imageSrc,
    imageAlt: item.imageAlt || imageAlt || item.title,
  }));

  return (
    <section aria-label={ariaLabel} className="relative z-10 overflow-hidden bg-deep py-[var(--section-space)] text-deep-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] opacity-70">
          Featured Dining
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase leading-[1.05] tracking-tight text-white">
          Curated Food Experiences
        </h2>
      </div>

      <div className="mt-[clamp(2rem,4vw,3.5rem)] w-full">
        <SpatialCardSlider items={cardItems} ariaLabel={ariaLabel} autoplay={4} />
      </div>

      {cta && (
        <div className="mt-[clamp(2.5rem,5vw,4rem)] flex justify-center">
          <a
            href={cta.href}
            className="group relative flex size-[6.5rem] items-center justify-center rounded-full text-white lg:size-[7.5rem]"
          >
            <svg aria-hidden="true" viewBox="0 0 112 112" fill="none" className="absolute inset-0 size-full -rotate-90">
              <circle cx="56" cy="56" r="55" stroke="currentColor" strokeOpacity={0.35} strokeWidth={1} />
              <circle
                cx="56"
                cy="56"
                r="55"
                stroke="currentColor"
                strokeWidth={1}
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset="1"
                className="transition-[stroke-dashoffset] duration-[var(--dur-slow)] ease-[var(--ease-in-out)] group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0]"
              />
            </svg>
            <p className="relative max-w-[5.5rem] text-center text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)]">
              {cta.text}
            </p>
          </a>
        </div>
      )}
    </section>
  );
};

export default ServicesNightList;
