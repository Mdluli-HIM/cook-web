import Image from "next/image";

export function LocationInfoSection() {
  return (
    <section className="location-section">
      <div className="container-shell">
        <div className="location-section__grid">
          <article className="location-card">
            <div className="location-card__icon-slot">
              <Image
                src="/icons/restaurant-icon.svg"
                alt=""
                width={104}
                height={104}
              />
            </div>

            <h3 className="location-card__title">Beach Bar / Restaurant</h3>

            <p className="location-card__address">
              Andén de poniente S/N, Puerto de Mahón
            </p>

            <p className="location-card__hours">
              <span>Sunday to Thursday 12:00–22:30</span>
              <span>Friday and Saturday 12:00–23:30</span>
            </p>
          </article>

          <article className="location-card">
            <div className="location-card__icon-slot">
              <Image
                src="/icons/delivery-icon.svg"
                alt=""
                width={104}
                height={104}
              />
            </div>

            <h3 className="location-card__title">
              Delivery / Take Away / Dine In
            </h3>

            <p className="location-card__address">
              Avinguda de Josep A. Clavé, 35, Mahón
            </p>

            <p className="location-card__hours">
              <span>Every day 19:30–23:00</span>
            </p>
          </article>
        </div>

        <p className="location-section__note">
          Home delivery to Mahón is €2. Es Castell, Sant Lluís, Sant Climent, Sa
          Mesquida, and Cala Llonga: €3.
        </p>
      </div>
    </section>
  );
}
