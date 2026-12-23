import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Media from "@/components/kit/Media";

gsap.registerPlugin(ScrollTrigger);

export interface CursorPhotoTrailItem {
  imageSrc?: string;
  videoSrc?: string;
  imageAlt?: string;
}

export interface CursorPhotoTrailProps {
  items?: CursorPhotoTrailItem[];
  className?: string;
  containerRef?: React.RefObject<HTMLElement | null>;
}

const DEFAULT_ITEMS: CursorPhotoTrailItem[] = [
  {
    imageSrc: "https://img.b2bpic.net/free-photo/luxury-sushi-platter_23-2151942430.jpg?_wi=1",
    imageAlt: "Luxury sushi platter",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/sizzling-steak-dinner-presentation_23-2151950817.jpg",
    imageAlt: "Sizzling steak dinner",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/assortment-gourmet-mini-tarts-with-various-toppings_84443-87326.jpg",
    imageAlt: "Gourmet mini tarts",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/baking-delicious-pizza-with-wood-fired-oven_23-2150134253.jpg",
    imageAlt: "Wood-fired pizza",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-delicious-tacos-with-avocado_23-2152026865.jpg",
    imageAlt: "Tacos with avocado",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/fettuccine-pasta-with-black-truffle-slices-dark-marble-background_84443-94449.jpg",
    imageAlt: "Black truffle fettuccine",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/salmon-sushi_74190-2646.jpg",
    imageAlt: "Salmon sushi",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/fried-meatball-with-topped-with-white-cheese-with-herbs_141793-1185.jpg",
    imageAlt: "Gourmet meatball with herbs",
  },
];

export default function CursorPhotoTrail({
  items = DEFAULT_ITEMS,
  className = "",
  containerRef,
}: CursorPhotoTrailProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const targetElement = containerRef?.current || wrapper;

    const images = Array.from(wrapper.querySelectorAll<HTMLElement>('[data-trail="item"]'));
    if (!images.length) return;

    let index = 0;
    let fadeTimeout: ReturnType<typeof setTimeout>;
    let introTween: gsap.core.Tween | undefined;

    const hide = (img: HTMLElement, duration = 0.8) =>
      gsap.to(img, { autoAlpha: 0, scale: 0.2, duration, ease: "expo.out" });

    const show = (x: number, y: number, fadeDelay: number) => {
      if (index >= images.length) hide(images[(index - images.length) % images.length]);
      const img = images[index % images.length];
      gsap.set(img, {
        x: x - img.offsetWidth / 2,
        y: y - img.offsetHeight / 2,
        zIndex: index + 10,
        force3D: true,
      });
      gsap.fromTo(img, { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.2, overwrite: true });
      index++;
      clearTimeout(fadeTimeout);
      fadeTimeout = setTimeout(() => images.forEach((image) => hide(image)), fadeDelay);
    };

    const reset = () => {
      clearTimeout(fadeTimeout);
      images.forEach((img) => {
        gsap.killTweensOf(img);
        gsap.set(img, { autoAlpha: 0, scale: 1 });
      });
    };

    const intro = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? undefined
      : ScrollTrigger.create({
          trigger: targetElement,
          start: "top 25%",
          once: true,
          onEnter: () => {
            const { width, height } = wrapper.getBoundingClientRect();
            const step = Math.max(width / 12, 60);
            const path = { t: 0 };
            let lastX = -Infinity;
            introTween = gsap.to(path, {
              t: 1,
              duration: 1.6,
              ease: "power3.inOut",
              onUpdate: () => {
                const x = width * (0.1 + path.t * 0.8);
                const y = height * (0.5 + Math.sin(path.t * Math.PI * 2) * 0.18);
                if (x - lastX < step) return;
                lastX = x;
                show(x, y, 350);
              },
            });
          },
        });

    const mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
      let lastX = 0;
      let lastY = 0;
      let isActive = false;
      const threshold = window.innerWidth / 20;

      function onMove(e: MouseEvent) {
        if (!isActive) return;
        const rect = wrapper!.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

        if (Math.hypot(x - lastX, y - lastY) > threshold) {
          show(x, y, 350);
          lastX = x;
          lastY = y;
        }
      }

      function onMouseLeave() {
        clearTimeout(fadeTimeout);
        images.forEach((img) => hide(img, 0.5));
        lastX = 0;
        lastY = 0;
      }

      function startTrail() {
        if (isActive) return;
        isActive = true;
        targetElement.addEventListener("mousemove", onMove);
        targetElement.addEventListener("mouseleave", onMouseLeave);
      }

      function stopTrail() {
        if (!isActive) return;
        isActive = false;
        targetElement.removeEventListener("mousemove", onMove);
        targetElement.removeEventListener("mouseleave", onMouseLeave);
        reset();
      }

      const trigger = ScrollTrigger.create({
        trigger: targetElement,
        start: "top bottom",
        end: "bottom top",
        onEnter: startTrail,
        onEnterBack: startTrail,
        onLeave: stopTrail,
        onLeaveBack: stopTrail,
      });

      return () => {
        stopTrail();
        trigger.kill();
      };
    });

    mm.add("(max-width: 768px)", () => {
      let lastScrollY = window.scrollY;
      const threshold = 100;

      function onScroll() {
        const rect = wrapper!.getBoundingClientRect();
        if (rect.top > window.innerHeight || rect.bottom < 0) return;

        if (Math.abs(window.scrollY - lastScrollY) > threshold) {
          const img = images[index % images.length];
          const x = Math.random() * (rect.width - img.offsetWidth) + img.offsetWidth / 2;
          const y = Math.random() * (rect.height - img.offsetHeight) + img.offsetHeight / 2;
          show(x, y, 500);
          lastScrollY = window.scrollY;
        }
      }

      window.addEventListener("scroll", onScroll);

      return () => {
        window.removeEventListener("scroll", onScroll);
        reset();
      };
    });

    return () => {
      mm.revert();
      intro?.kill();
      introTween?.kill();
      reset();
    };
  }, [containerRef]);

  return (
    <div
      ref={wrapperRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {items.map((item, i) => (
        <div
          key={i}
          data-trail="item"
          className="invisible absolute left-0 top-0 h-44 w-36 overflow-hidden rounded-[var(--radius-image)] border border-white/25 shadow-2xl pointer-events-none sm:h-56 sm:w-44 lg:h-64 lg:w-52"
        >
          {item.videoSrc ? (
            <video
              src={item.videoSrc}
              className="h-full w-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            />
          ) : (
            <Media
              src={item.imageSrc || ""}
              alt={item.imageAlt || "Dining guide photo"}
              className="h-full w-full object-cover"
            />
          )}
        </div>
      ))}
    </div>
  );
}
