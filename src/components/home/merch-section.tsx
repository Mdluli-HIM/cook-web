import Image from "next/image";

export function MerchSection() {
  return (
    <section className="bg-site overflow-hidden py-24 md:py-28 lg:py-32">
      <div className="container-shell">
        <div className="flex justify-center">
          <button className="pill-button px-8 md:px-10">Our Store</button>
        </div>

        <div className="merch-stage relative mt-14 md:mt-16">
          <div className="merch-band merch-band-solid merch-band-top">
            COOK LIFE &nbsp; COOK LIFE &nbsp; COOK LIFE
          </div>

          <div className="merch-band merch-band-outline merch-band-mid">
            COOK LIFE &nbsp; COOK LIFE &nbsp; COOK LIFE
          </div>

          <div className="merch-band merch-band-solid merch-band-bottom">
            COOK LIFE &nbsp; COOK LIFE &nbsp; COOK LIFE
          </div>

          <div className="relative z-20 mx-auto flex justify-center pt-12 md:pt-16">
            <div className="merch-card">
              <Image
                src="/images/merch-card.jpg"
                alt="Cook merchandise"
                width={900}
                height={1100}
                className="merch-card-image"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-[1120px] text-center md:mt-10">
          <h3 className="merch-statement text-site">
            WE DRESS HOW WE TALK — BOLD, EASY, AND FULL OF MENORCA FLAVOR.
          </h3>

          <div className="mt-7 flex justify-center">
            <button className="pill-button pill-button--section">
              Our Store
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
