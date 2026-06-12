import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="footer-contact">
      <section className="footer-contact__cta-panel">
        <div className="container-shell footer-contact__cta-inner">
          <div className="footer-contact__copy">
            <h2 className="footer-contact__headline">
              <span>IF YOU WANT</span>
              <span>TO JOIN</span>
              <span>THE TEAM</span>
            </h2>

            <p className="footer-contact__text">
              Email us at{" "}
              <a href="mailto:rrhh@cookmenorca.com">rrhh@cookmenorca.com</a>,
              attach your résumé, and tell us a bit about yourself!
            </p>

            <a
              href="mailto:rrhh@cookmenorca.com"
              className="footer-contact__outline-btn"
            >
              Contact us
            </a>
          </div>

          <div className="footer-contact__art" aria-hidden="true">
            <div className="footer-contact__mascot-slot">
              <Image
                src="/icons/footer-mascot.svg"
                alt=""
                width={720}
                height={520}
                priority={false}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="footer-contact__bottom">
        <div className="container-shell footer-contact__bottom-grid">
          <div className="footer-contact__brand-block">
            <div className="footer-contact__brand">COOK</div>

            <div className="footer-contact__socials">
              <a
                href="#"
                aria-label="Instagram"
                className="footer-contact__social-slot"
              >
                <Image
                  src="/icons/instagram.svg"
                  alt=""
                  width={26}
                  height={26}
                />
              </a>

              <a
                href="#"
                aria-label="WhatsApp"
                className="footer-contact__social-slot"
              >
                <Image
                  src="/icons/whatsapp.svg"
                  alt=""
                  width={26}
                  height={26}
                />
              </a>

              <a
                href="#"
                aria-label="Delivery"
                className="footer-contact__social-slot"
              >
                <Image src="/icons/scooter.svg" alt="" width={26} height={26} />
              </a>

              <a
                href="#"
                aria-label="TikTok"
                className="footer-contact__social-slot"
              >
                <Image src="/icons/tiktok.svg" alt="" width={26} height={26} />
              </a>
            </div>
          </div>

          <nav className="footer-contact__col footer-contact__col--links">
            <a href="#">Place order</a>
            <a href="#">Large orders</a>
            <a href="#">Delivery</a>
            <a href="#">Store</a>
          </nav>

          <div className="footer-contact__col footer-contact__col--info">
            <h3>Beach bar</h3>
            <p>Andén de poniente S/N, Puerto de Mahón, Menorca</p>

            <h3>Delivery / Take Away / Dine In</h3>
            <p>Avinguda de Josep A. Clavé, 35, Mahón, Menorca</p>
          </div>

          <div className="footer-contact__col footer-contact__col--info">
            <h3>Contact</h3>
            <a href="mailto:hola@cookmenorca.com">hola@cookmenorca.com</a>

            <h3>Cookies</h3>
            <a href="#">Privacy policy</a>
          </div>
        </div>
      </section>
    </footer>
  );
}
