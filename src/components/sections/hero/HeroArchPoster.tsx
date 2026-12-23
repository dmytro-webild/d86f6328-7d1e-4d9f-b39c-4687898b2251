import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import type { CursorPhotoTrailItem } from "@/components/animation/CursorPhotoTrail";

type HeroArchPosterProps = {
  title?: string;
  script?: string;
  labelLeft?: string;
  labelRight?: string;
  marquee?: string[];
  imageSrc?: string;
  imageAlt?: string;
  cta?: { text: string; href: string };
  intro?: boolean;
  introDelay?: number;
  trailImages?: CursorPhotoTrailItem[];
};

const DEFAULT_FOOD_PHOTOS = [
  "https://img.b2bpic.net/free-photo/luxury-sushi-platter_23-2151942430.jpg?_wi=1",
  "https://img.b2bpic.net/free-photo/sizzling-steak-dinner-presentation_23-2151950817.jpg?_wi=1",
  "https://img.b2bpic.net/free-photo/assortment-gourmet-mini-tarts-with-various-toppings_84443-87326.jpg?_wi=1",
  "https://img.b2bpic.net/free-photo/baking-delicious-pizza-with-wood-fired-oven_23-2150134253.jpg?_wi=1",
  "https://img.b2bpic.net/free-photo/close-up-delicious-tacos-with-avocado_23-2152026865.jpg?_wi=1",
  "https://img.b2bpic.net/free-photo/fettuccine-pasta-with-black-truffle-slices-dark-marble-background_84443-94449.jpg?_wi=1",
  "https://img.b2bpic.net/free-photo/salmon-sushi_74190-2646.jpg?_wi=1",
  "https://img.b2bpic.net/free-photo/fried-meatball-with-topped-with-white-cheese-with-herbs_141793-1185.jpg?_wi=1",
  "https://img.b2bpic.net/free-photo/close-up-male-chef-s-hand-holding-roasted-beef-dish-hand_23-2147863780.jpg",
  "https://img.b2bpic.net/free-photo/grilled-beef-steak-with-asparagus-roasted-vegetables_84443-94484.jpg",
  "https://img.b2bpic.net/free-photo/side-view-friends-eating-restaurant_23-2150491778.jpg",
  "https://img.b2bpic.net/free-photo/sushi-set-philadelphia-california-hot-roll-with-ginger-cucumber-soy-sauce-plate_140725-11011.jpg",
];

const HeroArchPoster = ({
  title = "Review Eats",
  script = "Guide",
  labelLeft = "Expert Dining",
  labelRight = "Honest Ratings",
  marquee = ["Fine Dining", "Local Cafes", "Chef Tables", "Street Eats"],
  imageSrc,
  cta = { text: "Discover Eats", href: "#pricing" },
  trailImages,
}: HeroArchPosterProps) => {
  const trailUrls = trailImages?.map((t) => t.imageSrc).filter(Boolean) as string[] || [];
  const rawScreens = [
    imageSrc,
    ...trailUrls,
    ...DEFAULT_FOOD_PHOTOS,
  ].filter((url): url is string => Boolean(url));

  const screens = Array.from(new Set(rawScreens));

  return (
    <ScreenWellHero
      title={title}
      script={script}
      labelLeft={labelLeft}
      labelRight={labelRight}
      marquee={marquee}
      primaryButton={cta}
      screens={screens}
      length={3}
    />
  );
};

export default HeroArchPoster;
