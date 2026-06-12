import Image from "next/image";

export function IntroSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-shell grid items-start gap-10 lg:grid-cols-[0.95fr_1.15fr] lg:gap-14">
        <div className="pt-4">
          <h2 className="max-w-[11ch] font-display text-[3.8rem] uppercase leading-[0.9] tracking-[-0.08em] text-mustard md:text-[6rem]">
            This is a way of life
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-[1.15] text-forest md:text-[2rem]">
            Cook is a beach bar and restaurant in the Port of Mahón, on the
            island of Menorca. Since 2016, we&apos;ve been dedicated to what we
            do best: <span className="font-semibold">hamburgers.</span>
          </p>

          <p className="font-hand-site text-hand-accent mt-12 text-[3.2rem] leading-none md:mt-14 md:text-[4.8rem] md:rotate-[-8deg]">
            @cook
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="overflow-hidden rounded-[2rem] md:rounded-[2.5rem]">
            <Image
              src="/images/venue-sign.jpg"
              alt="Venue sign"
              width={700}
              height={950}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="overflow-hidden rounded-[2rem] md:rounded-[2.5rem]">
            <Image
              src="/images/venue-space.jpg"
              alt="Venue space"
              width={700}
              height={950}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
