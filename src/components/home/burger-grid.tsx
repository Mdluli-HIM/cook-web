"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { burgers } from "@/data/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function BurgerGrid() {
  const root = useRef<HTMLElement | null>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);

  useGSAP(
    () => {
      if (!root.current) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const cleanupFns: Array<() => void> = [];

      const ctx = gsap.context(() => {
        const title = root.current?.querySelector(".burger-section-title");
        const cardList = gsap.utils.toArray<HTMLElement>(".burger-card");
        const mediaList = gsap.utils.toArray<HTMLElement>(
          "[data-burger-media]",
        );
        const nameList = gsap.utils.toArray<HTMLElement>("[data-burger-name]");
        const copyList = gsap.utils.toArray<HTMLElement>("[data-burger-copy]");

        if (!prefersReducedMotion) {
          if (title) {
            gsap.from(title, {
              y: 26,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: root.current,
                start: "top 78%",
              },
            });
          }

          const introTl = gsap.timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top 72%",
            },
          });

          introTl
            .from(
              cardList,
              {
                y: (index) => (index === 1 ? 150 : 110),
                opacity: 0,
                scale: (index) => (index === 1 ? 0.9 : 0.95),
                rotateZ: (index) => (index === 0 ? -3 : index === 2 ? 3 : 0),
                duration: 1.15,
                stagger: 0.12,
                ease: "power4.out",
              },
              0,
            )
            .from(
              mediaList[1],
              {
                scale: 1.08,
                duration: 1.2,
                ease: "power3.out",
              },
              0.08,
            )
            .from(
              nameList,
              {
                y: 22,
                opacity: 0,
                duration: 0.65,
                stagger: 0.08,
                ease: "power3.out",
              },
              0.35,
            )
            .from(
              copyList,
              {
                y: 16,
                opacity: 0,
                duration: 0.55,
                stagger: 0.08,
                ease: "power3.out",
              },
              0.48,
            );

          mediaList.forEach((media, index) => {
            const floatAmount = index === 1 ? -6.5 : -3.5;
            const scrollAmount = index === 1 ? -9 : -4.5;

            gsap.to(media, {
              yPercent: floatAmount,
              repeat: -1,
              yoyo: true,
              duration: index === 1 ? 2.4 : 3,
              ease: "sine.inOut",
            });

            gsap.to(media, {
              yPercent: scrollAmount,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.1,
              },
            });
          });
        }

        cards.current.forEach((card, index) => {
          if (!card || prefersReducedMotion) return;
          if (!window.matchMedia("(pointer: fine)").matches) return;

          const media = card.querySelector<HTMLElement>("[data-burger-media]");
          const name = card.querySelector<HTMLElement>("[data-burger-name]");
          const copy = card.querySelector<HTMLElement>("[data-burger-copy]");

          if (!media || !name || !copy) return;

          const intensity = index === 1 ? 1.45 : 0.9;
          const hoverScale = index === 1 ? 1.085 : 1.04;
          const hoverX = index === 1 ? 14 : 8;
          const hoverY = index === 1 ? 12 : 7;

          const rotateXTo = gsap.quickTo(media, "rotationX", {
            duration: 0.45,
            ease: "power3.out",
          });

          const rotateYTo = gsap.quickTo(media, "rotationY", {
            duration: 0.45,
            ease: "power3.out",
          });

          const xTo = gsap.quickTo(media, "x", {
            duration: 0.45,
            ease: "power3.out",
          });

          const yTo = gsap.quickTo(media, "y", {
            duration: 0.45,
            ease: "power3.out",
          });

          const scaleTo = gsap.quickTo(media, "scale", {
            duration: 0.45,
            ease: "power3.out",
          });

          const nameYTo = gsap.quickTo(name, "y", {
            duration: 0.35,
            ease: "power3.out",
          });

          const copyYTo = gsap.quickTo(copy, "y", {
            duration: 0.35,
            ease: "power3.out",
          });

          const handleMove = (event: MouseEvent) => {
            const bounds = card.getBoundingClientRect();
            const px = (event.clientX - bounds.left) / bounds.width;
            const py = (event.clientY - bounds.top) / bounds.height;

            const mx = (px - 0.5) * 2;
            const my = (py - 0.5) * 2;

            rotateYTo(mx * 11 * intensity);
            rotateXTo(-my * 8 * intensity);
            xTo(mx * hoverX);
            yTo(my * -hoverY);
            scaleTo(hoverScale);

            nameYTo(index === 1 ? -8 : -5);
            copyYTo(index === 1 ? -6 : -3);
          };

          const handleLeave = () => {
            rotateXTo(0);
            rotateYTo(0);
            xTo(0);
            yTo(0);
            scaleTo(1);

            nameYTo(0);
            copyYTo(0);
          };

          card.addEventListener("mousemove", handleMove);
          card.addEventListener("mouseleave", handleLeave);

          cleanupFns.push(() => {
            card.removeEventListener("mousemove", handleMove);
            card.removeEventListener("mouseleave", handleLeave);
          });
        });
      }, root);

      return () => {
        cleanupFns.forEach((fn) => fn());
        ctx.revert();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="bg-site overflow-hidden py-24 md:py-28 lg:py-32"
    >
      <div className="container-shell">
        <div className="mb-14 flex justify-center md:mb-18 lg:mb-20">
          <h2 className="burger-section-title text-site text-center">
            OUR BURGERS
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-16 md:grid-cols-3 md:items-end md:gap-8 lg:gap-12">
          {burgers.map((burger, index) => (
            <article
              key={burger.name}
              ref={(node) => {
                cards.current[index] = node;
              }}
              className={`burger-card text-center ${
                index === 1 ? "burger-card--featured" : ""
              }`}
            >
              <div
                className={[
                  "flex items-end justify-center",
                  index === 0 && "h-[230px] md:h-[270px] lg:h-[300px]",
                  index === 1 && "h-[250px] md:h-[300px] lg:h-[340px]",
                  index === 2 && "h-[220px] md:h-[255px] lg:h-[285px]",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <div data-burger-media className="burger-media-stage">
                  <Image
                    src={burger.image}
                    alt={burger.name}
                    width={700}
                    height={520}
                    className={[
                      "burger-media-img h-auto object-contain",
                      index === 0 && "w-[82%] md:w-[84%] lg:w-[86%]",
                      index === 1 && "w-[90%] md:w-[94%] lg:w-[97%]",
                      index === 2 && "w-[72%] md:w-[75%] lg:w-[78%]",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  />
                </div>
              </div>

              <h3
                data-burger-name
                className="burger-name text-site mt-8 md:mt-10"
              >
                {burger.name}
              </h3>

              <p
                data-burger-copy
                className="burger-copy text-site mx-auto mt-4 max-w-[18ch]"
              >
                {burger.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
