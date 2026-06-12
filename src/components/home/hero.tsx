"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero() {
  const root = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (!root.current) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const ctx = gsap.context(() => {
        if (prefersReducedMotion) return;

        gsap.from(".hero-kicker", {
          y: 18,
          opacity: 0,
          duration: 0.75,
          delay: 0.15,
          ease: "power3.out",
        });

        gsap.from(".hero-line", {
          yPercent: 100,
          opacity: 0,
          duration: 1,
          stagger: 0.08,
          delay: 0.22,
          ease: "power4.out",
        });

        gsap.from(".hero-cta", {
          y: 18,
          opacity: 0,
          duration: 0.7,
          delay: 0.5,
          ease: "power3.out",
        });

        gsap.from(".hero-bg-media", {
          scale: 1.06,
          duration: 1.8,
          ease: "power3.out",
        });

        gsap.to(".hero-bg-media", {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.1,
          },
        });

        gsap.to(".hero-copy-wrap", {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }, root);

      return () => ctx.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero-shell relative isolate overflow-hidden">
      <div className="hero-bg-media absolute inset-0">
        <Image
          src="/images/hero-home.jpg"
          alt="Cook delivery hero"
          fill
          priority
          className="hero-bg-image"
        />
      </div>

      <div className="hero-overlay absolute inset-0" />

      <div className="container-shell relative z-10">
        <div className="hero-copy-wrap flex min-h-[calc(100vh-7rem)] flex-col items-center justify-center text-center">
          <p className="hero-kicker">
            With our delivery service, enjoy
          </p>

          <div className="hero-title-wrap mt-3 overflow-hidden">
            <h1 className="hero-title">
              <span className="hero-line block">COOK</span>
              <span className="hero-line block">AT HOME</span>
            </h1>
          </div>

          <div className="hero-cta mt-7 md:mt-8">
            <button className="pill-button pill-button--hero">
              Place Order
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
