"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { CookieBar } from "@/components/site/cookie-bar";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function DeliveryPage() {
  const root = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (!root.current) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const ctx = gsap.context(() => {
        if (prefersReducedMotion) return;

        gsap.from(".delivery-hero__title", {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
        });

        gsap.from(".delivery-hero__cta", {
          y: 18,
          opacity: 0,
          duration: 0.7,
          delay: 0.12,
          ease: "power3.out",
        });

        gsap.from(".delivery-hero__map", {
          y: 54,
          opacity: 0,
          scale: 0.96,
          duration: 1.15,
          delay: 0.18,
          ease: "power3.out",
        });

        gsap.to(".delivery-hero__map", {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: ".delivery-hero",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });

        gsap.from(".delivery-address__eyebrow", {
          scrollTrigger: {
            trigger: ".delivery-address",
            start: "top 82%",
          },
          y: 20,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        });

        gsap.from(".delivery-address__headline span", {
          scrollTrigger: {
            trigger: ".delivery-address",
            start: "top 78%",
          },
          yPercent: 110,
          opacity: 0,
          stagger: 0.08,
          duration: 0.9,
          ease: "power4.out",
        });

        gsap.from(".delivery-address__schedule-label", {
          scrollTrigger: {
            trigger: ".delivery-address",
            start: "top 75%",
          },
          y: 16,
          opacity: 0,
          duration: 0.55,
          delay: 0.12,
          ease: "power3.out",
        });

        gsap.from(".delivery-address__schedule-time span", {
          scrollTrigger: {
            trigger: ".delivery-address",
            start: "top 74%",
          },
          yPercent: 108,
          opacity: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: "power4.out",
        });

        gsap.from(".delivery-address__badge", {
          scrollTrigger: {
            trigger: ".delivery-address",
            start: "top 78%",
          },
          x: 28,
          y: 18,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });

        gsap.from(".delivery-night__car", {
          scrollTrigger: {
            trigger: ".delivery-night",
            start: "top 82%",
          },
          y: 64,
          opacity: 0,
          scale: 0.95,
          duration: 1,
          ease: "power3.out",
        });

        gsap.to(".delivery-night__car", {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: ".delivery-night",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.15,
          },
        });

        gsap.from(
          [
            ".delivery-service__title",
            ".delivery-service__intro",
            ".delivery-service__headline",
            ".delivery-service__copy",
          ],
          {
            scrollTrigger: {
              trigger: ".delivery-service",
              start: "top 80%",
            },
            y: 30,
            opacity: 0,
            duration: 0.82,
            stagger: 0.08,
            ease: "power3.out",
          },
        );

        gsap.from([".delivery-dinein__headline", ".delivery-dinein__copy"], {
          scrollTrigger: {
            trigger: ".delivery-dinein",
            start: "top 84%",
          },
          y: 30,
          opacity: 0,
          duration: 0.82,
          stagger: 0.08,
          ease: "power3.out",
        });
      }, root);

      return () => ctx.revert();
    },
    { scope: root },
  );

  return (
    <>
      <SiteHeader />

      <main ref={root} className="delivery-page">
        <section className="delivery-hero">
          <div className="container-shell delivery-hero__inner">
            <div className="delivery-hero__top">
              <h1 className="delivery-hero__title hand-note">DELIVERY</h1>

              <Link
                href="/place-order"
                className="pill-button pill-button--hero delivery-hero__cta"
              >
                PLACE ORDER
              </Link>
            </div>

            <div className="delivery-hero__map-wrap">
              <Image
                src="/images/delivery/delivery-map.svg"
                alt="Cook delivery map illustration"
                width={1300}
                height={1200}
                priority
                className="delivery-hero__map"
              />
            </div>
          </div>
        </section>

        <section className="delivery-address">
          <div className="container-shell delivery-address__inner">
            <div className="delivery-address__copy">
              <p className="delivery-address__eyebrow">
                EXCLUSIVE SERVICE FOR MAHÓN, SANT CLIMENT, LLUCMAÇANES, SA
                MESQUIDA, CALA LLONGA, ES CASTELL, SANT LLUÍS FROM COOK
                DELIVERY
              </p>

              <h2 className="delivery-address__headline">
                <span>AV. JOSÉ ANSELMO CLAVÉ 35,</span>
                <span>MAHÓN</span>
              </h2>

              <p className="delivery-address__schedule-label">SCHEDULE</p>

              <h3 className="delivery-address__schedule-time">
                <span>EVERY DAY FROM 7:30 PM TO</span>
                <span>11:00 PM</span>
              </h3>
            </div>

            <div className="delivery-address__badge-wrap">
              <Image
                src="/images/delivery/paput-delivery-badge.svg"
                alt="Cook delivery logo"
                width={260}
                height={260}
                className="delivery-address__badge"
              />
            </div>
          </div>

          <div className="container-shell delivery-night__inner">
            <div className="delivery-night__car-wrap">
              <Image
                src="/images/delivery/night-delivery-car.png"
                alt="Cook night delivery car illustration"
                width={1400}
                height={1100}
                className="delivery-night__car"
              />
            </div>
          </div>
        </section>

        <section className="delivery-service">
          <div className="container-shell delivery-service__inner">
            <h2 className="delivery-service__title">SERVICE OPTIONS</h2>

            <p className="delivery-service__intro">
              Pick up your order at the store
              <br />
              OR receive it comfortably at home 🛵
            </p>

            <h3 className="delivery-service__headline">
              ORDER COOK FOR HOME
              <br />
              DELIVERY EASILY AND QUICKLY
            </h3>

            <p className="delivery-service__copy">
              Through our website
              <br />
              OR via{" "}
              <a href="https://wa.me/" target="_blank" rel="noreferrer">
                WhatsApp here
              </a>{" "}
              🛵
            </p>
          </div>
        </section>

        <section className="delivery-dinein">
          <div className="container-shell delivery-dinein__inner">
            <h2 className="delivery-dinein__headline">
              AND IF YOU PREFER TO EAT IN THE
              <br />
              RESTAURANT
            </h2>

            <p className="delivery-dinein__copy">
              We have tables so you can enjoy your order right away 🍽️
              <br />
              *
              <br />
              Only for the new location at Av. José Anselmo Clavé 35, Mahón.
            </p>
          </div>
        </section>

        <SiteFooter />
      </main>

      <CookieBar />
    </>
  );
}
