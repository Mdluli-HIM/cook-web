"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const menuItems = [
  { label: "PLACE ORDER", href: "/place-order" },
  { label: "DELIVERY", href: "/delivery" },
  { label: "ABOUT COOK", href: "/about-cook" },
  { label: "STORE", href: "/shop" },
  { label: "EVENTS", href: "/events" },
  { label: "LARGE ORDERS", href: "/large-orders" },
];

const socialLinks = [
  { label: "Instagram", href: "#", icon: "/icons/instagram.svg" },
  { label: "WhatsApp", href: "#", icon: "/icons/whatsapp.svg" },
  { label: "Delivery", href: "#", icon: "/icons/scooter.svg" },
  { label: "TikTok", href: "#", icon: "/icons/tiktok.svg" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const menuTimeline = useRef<gsap.core.Timeline | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const activeHref =
    menuItems.find((item) => {
      if (item.href === "/") return pathname === "/";
      return pathname === item.href || pathname.startsWith(`${item.href}/`);
    })?.href ?? null;

  const getIndicatorY = useCallback((href: string | null) => {
    const indicator = indicatorRef.current;
    const nav = navRef.current;

    if (!indicator || !nav || !href) return null;

    const target = itemRefs.current[href];
    if (!target) return null;

    const navBox = nav.getBoundingClientRect();
    const itemBox = target.getBoundingClientRect();
    const dotSize = indicator.offsetHeight || 14;

    return itemBox.top - navBox.top + itemBox.height / 2 - dotSize / 2;
  }, []);

  const moveIndicator = useCallback(
    (href: string | null, immediate = false) => {
      const indicator = indicatorRef.current;
      if (!indicator) return;

      if (!href) {
        gsap.to(indicator, {
          opacity: 0,
          scaleX: 0.6,
          scaleY: 0.6,
          duration: 0.18,
          ease: "power2.out",
        });
        return;
      }

      const y = getIndicatorY(href);
      if (y === null) return;

      gsap.to(indicator, {
        x: 0,
        y,
        opacity: 1,
        scaleX: 1,
        scaleY: 1,
        duration: immediate ? 0.2 : 0.62,
        ease: immediate ? "power3.out" : "elastic.out(1, 0.72)",
      });
    },
    [getIndicatorY],
  );

  const bounceIndicatorTo = useCallback(
    (href: string | null, onComplete?: () => void) => {
      const indicator = indicatorRef.current;
      if (!indicator || !href) {
        onComplete?.();
        return;
      }

      const targetY = getIndicatorY(href);
      if (targetY === null) {
        onComplete?.();
        return;
      }

      const currentY = Number(gsap.getProperty(indicator, "y")) || 0;
      const deltaY = targetY - currentY;
      const travel = Math.max(Math.abs(deltaY), 24);
      const arcX = 18;
      const arcY =
        deltaY * 0.5 - Math.sign(deltaY || 1) * Math.min(20, travel * 0.18);

      gsap.killTweensOf(indicator);

      const tl = gsap.timeline({ onComplete });

      tl.to(indicator, {
        opacity: 1,
        duration: 0.05,
      })
        .to(
          indicator,
          {
            scaleX: 1.45,
            scaleY: 0.72,
            duration: 0.09,
            ease: "power2.out",
          },
          0,
        )
        .to(
          indicator,
          {
            x: arcX,
            y: currentY + arcY,
            duration: 0.16,
            ease: "power2.out",
          },
          0.02,
        )
        .to(
          indicator,
          {
            scaleX: 0.82,
            scaleY: 1.18,
            duration: 0.12,
            ease: "power1.inOut",
          },
          0.1,
        )
        .to(
          indicator,
          {
            x: 0,
            y: targetY,
            duration: 0.22,
            ease: "power2.in",
          },
          0.16,
        )
        .to(
          indicator,
          {
            scaleX: 1.22,
            scaleY: 0.82,
            duration: 0.08,
            ease: "power2.out",
          },
          0.32,
        )
        .to(
          indicator,
          {
            scaleX: 1,
            scaleY: 1,
            duration: 0.42,
            ease: "elastic.out(1, 0.5)",
          },
          0.36,
        );
    },
    [getIndicatorY],
  );

  const closeMenu = useCallback(() => {
    setHoveredHref(null);
    setMenuOpen(false);
  }, []);

  const handleMenuLinkClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      event.preventDefault();
      if (isNavigating) return;

      if (href === pathname) {
        closeMenu();
        return;
      }

      setIsNavigating(true);
      setHoveredHref(href);

      bounceIndicatorTo(href, () => {
        setHoveredHref(null);
        setMenuOpen(false);

        window.setTimeout(() => {
          router.push(href);
          setIsNavigating(false);
        }, 120);
      });
    },
    [bounceIndicatorTo, closeMenu, isNavigating, pathname, router],
  );

  useGSAP(
    () => {
      if (!overlayRef.current) return;

      const overlay = overlayRef.current;
      const q = gsap.utils.selector(overlay);

      const links = q(".site-menu-overlay__link");
      const socials = q(".site-menu-overlay__social");
      const closeBtn = q(".site-menu-overlay__close");
      const indicator = q(".site-menu-overlay__indicator");

      gsap.set(overlay, {
        autoAlpha: 0,
        pointerEvents: "none",
      });

      gsap.set(links, {
        yPercent: 115,
        rotate: 1.5,
        transformOrigin: "0% 100%",
      });

      gsap.set(socials, {
        y: 24,
        opacity: 0,
        scale: 0.88,
      });

      gsap.set(closeBtn, {
        opacity: 0,
        scale: 0.72,
        rotate: -16,
      });

      gsap.set(indicator, {
        opacity: 0,
        x: 0,
        y: 0,
        scaleX: 0.6,
        scaleY: 0.6,
      });

      const tl = gsap.timeline({ paused: true });

      tl.eventCallback("onStart", () => {
        gsap.set(overlay, { pointerEvents: "auto" });
      });

      tl.eventCallback("onReverseComplete", () => {
        gsap.set(overlay, { pointerEvents: "none" });
      });

      tl.to(overlay, {
        autoAlpha: 1,
        duration: 0.18,
        ease: "power2.out",
      })
        .to(
          closeBtn,
          {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 0.7,
            ease: "back.out(2)",
          },
          0.04,
        )
        .to(
          links,
          {
            yPercent: 0,
            rotate: 0,
            duration: 0.95,
            stagger: 0.055,
            ease: "back.out(1.45)",
          },
          0.08,
        )
        .to(
          socials,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.55,
            stagger: 0.05,
            ease: "back.out(1.8)",
          },
          0.34,
        )
        .to(
          indicator,
          {
            opacity: 1,
            scaleX: 1,
            scaleY: 1,
            duration: 0.3,
            ease: "back.out(2)",
          },
          0.18,
        );

      menuTimeline.current = tl;
    },
    { scope: overlayRef },
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("menu-open", menuOpen);

    return () => {
      root.classList.remove("menu-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    const tl = menuTimeline.current;
    if (!tl) return;

    if (menuOpen) {
      tl.play();

      const raf = requestAnimationFrame(() => {
        moveIndicator(hoveredHref ?? activeHref, true);
      });

      return () => cancelAnimationFrame(raf);
    }

    tl.reverse();
  }, [menuOpen, activeHref, hoveredHref, moveIndicator]);

  useEffect(() => {
    if (!menuOpen || isNavigating) return;

    const raf = requestAnimationFrame(() => {
      moveIndicator(hoveredHref ?? activeHref, false);
    });

    const handleResize = () => {
      moveIndicator(hoveredHref ?? activeHref, true);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen, hoveredHref, activeHref, isNavigating, moveIndicator]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeMenu]);

  return (
    <>
      <header className="site-header">
        <div className="container-shell site-header__inner">
          <Link href="/" className="site-header__brand" aria-label="Cook home">
            COOK
          </Link>

          <div className="site-header__actions">
            <Link href="/place-order" className="site-header__order-btn">
              PLACE ORDER
            </Link>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="site-header__menu-btn"
            >
              <span className="site-header__menu-line" />
              <span className="site-header__menu-line" />
              <span className="site-header__menu-line" />
            </button>
          </div>
        </div>
      </header>

      <div ref={overlayRef} className="site-menu-overlay">
        <div className="site-menu-overlay__inner">
          <div className="site-menu-overlay__top">
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="site-menu-overlay__close"
            >
              <span />
              <span />
            </button>
          </div>

          <nav
            ref={navRef}
            className="site-menu-overlay__nav"
            aria-label="Main menu"
            onMouseLeave={() => setHoveredHref(null)}
          >
            <span ref={indicatorRef} className="site-menu-overlay__indicator" />

            {menuItems.map((item) => {
              const isCurrent = activeHref === item.href;

              return (
                <div key={item.label} className="site-menu-overlay__link-row">
                  <a
                    ref={(node) => {
                      itemRefs.current[item.href] = node;
                    }}
                    href={item.href}
                    onClick={(event) => handleMenuLinkClick(event, item.href)}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    className={`site-menu-overlay__link ${
                      isCurrent ? "site-menu-overlay__link--current" : ""
                    }`}
                  >
                    {item.label}
                  </a>
                </div>
              );
            })}
          </nav>

          <div className="site-menu-overlay__socials">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="site-menu-overlay__social"
              >
                <Image src={item.icon} alt="" width={26} height={26} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
