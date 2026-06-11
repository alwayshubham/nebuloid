import Image from "next/image";

const thumbnails = [
  { src: "/arrivals/arr1.jpg", active: false },
  { src: "/arrivals/arr4.jpg", active: false },
  { src: "/arrivals/arr5.jpg", active: false },
];

const countdown = [
  { value: "41", label: "Days" },
  { value: "14", label: "Hours" },
  { value: "24", label: "Minutes" },
  { value: "57", label: "Seconds" },
];

export default function OfferSection() {
  return (
    <section className="w-full">
      <section className="relative overflow-hidden bg-[#121212] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_10%,rgba(255,255,255,0.08),transparent_16%),radial-gradient(circle_at_82%_12%,rgba(255,255,255,0.04),transparent_16%),radial-gradient(circle_at_48%_68%,rgba(255,120,30,0.06),transparent_22%)] opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:6px_6px] opacity-[0.07]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.025),transparent_40%,rgba(0,0,0,0.24))]" />

        <div className="relative mx-auto max-w-[1440px] px-4 pb-16 pt-10 sm:px-6 lg:px-10 lg:pb-20 lg:pt-12">
          <div className="absolute right-[6%] top-[4%] hidden text-white/90 lg:block">
            <div
              className="origin-right -rotate-[8deg] text-[13px] tracking-[0.08em]"
              style={{ fontFamily: "cursive" }}
            >
              today&apos;s offer
            </div>
          </div>

          <div className="absolute inset-x-0 top-0 hidden lg:block">
            <div className="absolute right-[16%] top-[6%] h-24 w-24 rotate-[-18deg] rounded-full border border-black/50 bg-black/15 blur-[0.4px]" />
            <div className="absolute right-[10%] top-[12%] h-12 w-[180px] rotate-[12deg] border-t border-black/40" />
            <div className="absolute right-[8%] top-[20%] h-16 w-1 rotate-[18deg] bg-black/25" />
            <div className="absolute right-[22%] top-[26%] h-10 w-[120px] rotate-[-10deg] border-t border-black/30" />
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:gap-12">
            <div className="flex flex-col items-center lg:items-start">
              <div className="relative h-[258px] w-[232px] overflow-hidden bg-[#ff5a0f] shadow-[0_20px_28px_rgba(0,0,0,0.26)] sm:h-[280px] sm:w-[250px] lg:h-[282px] lg:w-[250px]">
                <Image
                  src="/arrivals/images.jpg"
                  alt="Offer Headphone"
                  fill
                  priority
                  sizes="(max-width: 1024px) 240px, 250px"
                  className="object-cover object-center"
                />
              </div>

              <div className="mt-5 flex items-center gap-2 sm:gap-3">
                {thumbnails.map((thumb, index) => (
                  <div
                    key={thumb.src}
                    className={`relative h-10 w-10 overflow-hidden rounded-[2px] border bg-[#0c0c0c] shadow-[0_8px_14px_rgba(0,0,0,0.26)] sm:h-11 sm:w-11 ${
                      index === 0 ? "border-[#7c7c7c]" : "border-white/12"
                    }`}
                  >
                    <Image
                      src={thumb.src}
                      alt={`Offer thumbnail ${index + 1}`}
                      fill
                      sizes="44px"
                      className="object-cover opacity-90"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto max-w-[520px] lg:mx-0 lg:max-w-none lg:pl-6 xl:pl-10">
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/82 sm:text-[12px]">
                Save 20%
              </p>

              <h2 className="mt-3 text-[clamp(1.9rem,3vw,3.2rem)] font-extrabold uppercase leading-[0.98] tracking-[0.02em] text-[#ff6c11]">
                Today&apos;s Offer
              </h2>

              <h3 className="mt-2 max-w-[12ch] text-[clamp(1.85rem,2.7vw,2.85rem)] font-bold uppercase leading-[1.02] tracking-[0.02em] text-white sm:max-w-none">
                JBL Tune 770NC - ₹ 5,999.00
              </h3>

              <p className="mt-4 max-w-[390px] text-[11px] leading-[1.7] text-white/68 sm:text-[12px] sm:leading-[1.55]">
                Lorem ipsum dolor sit amet consectetur. Sagittis ornare dictum felis mattis cursus. Dui sed mauris lectus dui odio. Luctus ullamcorper a nunc. Etiam arcu enim aenean nulla mattis. Bibendum sagittis adipiscing.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 sm:gap-4">
                <button className="rounded-[9px] bg-[linear-gradient(180deg,#ff5b6c_0%,#ec4c5f_100%)] px-6 py-3 text-[12px] font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_10px_18px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:px-8">
                  ORDER NOW
                </button>
                <button className="rounded-[9px] bg-[linear-gradient(180deg,#ff7a1b_0%,#ff5719_100%)] px-6 py-3 text-[12px] font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_10px_18px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:px-8">
                  YOUR CUSTOMIZATION
                </button>
              </div>
            </div>
          </div>
        </div>

        <svg
          className="absolute -bottom-px left-0 h-[92px] w-full"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,10 C160,86 360,100 720,96 C1040,92 1240,54 1440,64 L1440,100 L0,100 Z" fill="#8f8b97" />
        </svg>
      </section>

      <section className="bg-[#8f8b97] px-4 pb-16 pt-12 text-center text-white sm:px-6 lg:px-10 lg:pb-20 lg:pt-14">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold uppercase leading-none tracking-[0.02em] text-white">
            COMMING SOON
          </h2>

          <p className="mx-auto mt-4 max-w-[530px] text-[10px] leading-[1.7] text-white/82 sm:text-[11px]">
            Lorem ipsum dolor sit amet consectetur. Platea vitae ultricies eu aenean. Urna ut tortor tellus lectus. Hac dictumst lectus, ipsum ut. Pharetra proin faucibus pellentesque nec fermentum nunc.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {countdown.map((item) => (
              <div
                key={item.label}
                className="mx-auto flex h-[118px] w-full max-w-[162px] flex-col items-center justify-center rounded-[6px] bg-[#2a130f] shadow-[0_12px_18px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:-translate-y-1 hover:bg-[#301611]"
              >
                <div className="text-[clamp(2.1rem,4vw,2.75rem)] font-bold leading-none text-white">
                  {item.value}
                </div>
                <div className="mt-3 text-[12px] font-medium text-white">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}