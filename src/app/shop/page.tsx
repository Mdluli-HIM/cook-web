"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CookieBar } from "@/components/site/cookie-bar";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Product = {
  title: string;
  material: string;
  year: string;
  image: string;
  alt: string;
  position?: string;
  scale?: number;
};

const featuredProducts: Product[] = [
  {
    title: "COOK LIFE T-SHIRT",
    material: "100% cotton",
    year: "2026",
    image: "/images/store-section/store-1.jpg",
    alt: "Cook Life t-shirt",
    position: "center 50%",
    scale: 0.94,
  },
  {
    title: "T-SHIRT CAP STICK",
    material: "100% cotton",
    year: "2026",
    image: "/images/store-section/store-2.jpg",
    alt: "T-shirt cap stick",
    position: "center 51%",
    scale: 0.94,
  },
  {
    title: "FCKU COOK JERSEY",
    material: "100% cotton",
    year: "2026",
    image: "/images/store-section/store-3.jpg",
    alt: "Fcku Cook jersey",
    position: "center 50%",
    scale: 0.94,
  },
];

const products: Product[] = [
  {
    title: "DRY WALL CLUB T-SHIRT",
    material: "100% cotton",
    year: "2025",
    image: "/images/store-section/store-4.jpg",
    alt: "Dry Wall Club t-shirt",
    position: "center 47%",
    scale: 0.95,
  },
  {
    title: "XORIGUER CLASSIC T-SHIRT",
    material: "100% cotton",
    year: "2025",
    image: "/images/store-section/store-5.jpg",
    alt: "Xoriguer classic t-shirt",
    position: "center 49%",
    scale: 0.95,
  },
  {
    title: "YOUNG BLOOD T-SHIRT",
    material: "100% cotton, oversize",
    year: "2025",
    image: "/images/store-section/store-6.jpg",
    alt: "Young Blood t-shirt",
    position: "center 49%",
    scale: 0.95,
  },
  {
    title: "XORIGUER RETRO T-SHIRT",
    material: "100% cotton",
    year: "2025",
    image: "/images/store-section/store-7.jpg",
    alt: "Xoriguer retro t-shirt",
    position: "center 48%",
    scale: 0.945,
  },
  {
    title: "HOTEL SHIRT",
    material: "100% cotton",
    year: "2025",
    image: "/images/store-section/store-8.jpg",
    alt: "Hotel shirt",
    position: "center 49%",
    scale: 0.95,
  },
  {
    title: "STRIPED SHIRT",
    material: "100% cotton, oversize",
    year: "2025",
    image: "/images/store-section/store-9.jpg",
    alt: "Striped shirt",
    position: "center 49%",
    scale: 0.95,
  },
  {
    title: "CAPS",
    material: "Cook & Drywall Club",
    year: "2025",
    image: "/images/store-section/store-10.jpg",
    alt: "Cook caps",
    position: "center 48%",
    scale: 0.95,
  },
];

function StoreCard({ product }: { product: Product }) {
  return (
    <article className="store-card">
      <div className="store-card__media">
        <div
          className="store-card__image-inner"
          data-scale={product.scale ?? 0.95}
          style={
            {
              "--store-object-position": product.position ?? "center center",
              "--store-image-scale": product.scale ?? 0.95,
            } as React.CSSProperties
          }
        >
          <Image
            src={product.image}
            alt={product.alt}
            width={1400}
            height={1120}
            className="store-card__image"
          />
        </div>
      </div>

      <div className="store-card__meta">
        <div className="store-card__title-row">
          <h2 className="store-card__title">{product.title}</h2>
          <span className="store-card__year">{product.year}</span>
        </div>

        <p className="store-card__material">{product.material}</p>
      </div>
    </article>
  );
}

export default function ShopPage() {
  const root = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (!root.current) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const ctx = gsap.context(() => {
        if (prefersReducedMotion) return;

        gsap.from(".store-hero__title", {
          y: 22,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });

        gsap.from(".store-hero__copy", {
          y: 16,
          opacity: 0,
          duration: 0.7,
          delay: 0.08,
          ease: "power3.out",
        });

        gsap.from(".store-hero__collection > *", {
          y: 14,
          opacity: 0,
          duration: 0.65,
          delay: 0.14,
          stagger: 0.05,
          ease: "power3.out",
        });

        gsap.utils.toArray<HTMLElement>(".store-card").forEach((card) => {
          const imageInner = card.querySelector<HTMLElement>(
            ".store-card__image-inner",
          );
          const meta = card.querySelector<HTMLElement>(".store-card__meta");

          if (!imageInner || !meta) return;

          const baseScale = Number(imageInner.dataset.scale || 0.95);

          gsap.set(imageInner, {
            scale: baseScale,
            yPercent: 0,
          });

          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          });

          const onEnter = () => {
            gsap.to(imageInner, {
              scale: baseScale + 0.018,
              yPercent: -1.1,
              duration: 0.45,
              ease: "power3.out",
            });

            gsap.to(meta, {
              y: -2,
              duration: 0.3,
              ease: "power2.out",
            });
          };

          const onLeave = () => {
            gsap.to(imageInner, {
              scale: baseScale,
              yPercent: 0,
              duration: 0.45,
              ease: "power3.out",
            });

            gsap.to(meta, {
              y: 0,
              duration: 0.3,
              ease: "power2.out",
            });
          };

          card.addEventListener("mouseenter", onEnter);
          card.addEventListener("mouseleave", onLeave);

          return () => {
            card.removeEventListener("mouseenter", onEnter);
            card.removeEventListener("mouseleave", onLeave);
          };
        });
      }, root);

      return () => ctx.revert();
    },
    { scope: root },
  );

  return (
    <>
      <SiteHeader />

      <main ref={root} className="store-page">
        <section className="store-hero">
          <div className="container-shell store-hero__inner">
            <h1 className="store-hero__title hand-note">YOU&apos;RE ON TREND</h1>

            <p className="store-hero__copy">
              We&apos;ll be opening an online store soon. In the meantime, you
              can buy our merch at Cook Beach Bar and Cook Delivery.
            </p>

            <div className="store-hero__collection">
              <span className="store-hero__collection-label">COLLECTION</span>
              <span className="store-hero__collection-name">
                PRINTS - DJ NARDO
              </span>
            </div>
          </div>
        </section>

        <section className="store-grid-section">
          <div className="store-grid">
            {featuredProducts.map((product) => (
              <StoreCard key={product.title} product={product} />
            ))}

            {products.map((product) => (
              <StoreCard key={product.title} product={product} />
            ))}
          </div>
        </section>

        <SiteFooter />
      </main>

      <CookieBar />
    </>
  );
}
