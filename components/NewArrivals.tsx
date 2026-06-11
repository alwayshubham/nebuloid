import Image from "next/image";

const thumbnails = [
  "/arrivals/arr1.jpg",
  "/arrivals/arr2.jpg",
  "/arrivals/arr3.jpg",
  "/arrivals/arr4.jpg",
  "/arrivals/arr5.jpg",
];

const cards = [
  {
    image: "/arrivals/arr1.jpg",
    accent: "bg-[#ff5a12] text-white",
    circle: "bg-[#ff5a12]",
  },
  { image: "/arrivals/arr2.jpg", accent: "bg-[#f4f4f4] text-[#171717]", circle: "bg-[#ff5a12]" },
  { image: "/arrivals/arr3.jpg", accent: "bg-[#f4f4f4] text-[#171717]", circle: "bg-[#ff5a12]" },
  { image: "/arrivals/arr4.jpg", accent: "bg-[#f4f4f4] text-[#171717]", circle: "bg-[#ff5a12]" },
  { image: "/arrivals/arr5.jpg", accent: "bg-[#f4f4f4] text-[#171717]", circle: "bg-[#ff5a12]" },
  { image: "/arrivals/arr1.jpg", accent: "bg-[#f4f4f4] text-[#171717]", circle: "bg-[#ff5a12]" },
];

export default function NewArrivals() {
  return (
    <section className="w-full">
      <section className="relative overflow-hidden bg-[#121212] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.08),transparent_18%),radial-gradient(circle_at_78%_12%,rgba(255,255,255,0.05),transparent_16%),radial-gradient(circle_at_50%_75%,rgba(255,120,30,0.08),transparent_24%)] opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:6px_6px] opacity-[0.07]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_35%,rgba(0,0,0,0.2))]" />

        <div className="relative mx-auto max-w-[1440px] px-4 pb-16 pt-8 sm:px-6 lg:px-10 lg:pb-20 lg:pt-10">
          <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
            <div className="order-2 lg:order-1 lg:pl-3">
              <div className="flex flex-wrap items-end gap-x-2 uppercase tracking-[0.12em]">
                <h2 className="font-sans text-[clamp(2rem,4vw,3.95rem)] leading-none text-[#f3f3f1]">
                  New Arrivals
                </h2>
                <span className="pb-1 font-sans text-[clamp(0.75rem,1.15vw,0.95rem)] text-[#ff7b24]">
                  Product
                </span>
              </div>

              <h3 className="mt-6 max-w-[12ch] font-sans text-[clamp(1.9rem,3vw,2.95rem)] leading-[0.92] tracking-[0.03em] text-[#ff8b18] uppercase">
                JBL BOOMBOX 3 WI-FI
              </h3>

              <ul className="mt-5 space-y-2.5 text-[13px] leading-[1.25] text-white/72 sm:text-[14px]">
                <li className="flex items-start gap-2">
                  <span className="mt-[2px] text-[#67d85a]">✔</span>
                  <span>With 24 Hours Battery Life</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-[2px] text-[#67d85a]">✔</span>
                  <span>Massive JBL Original Pro Sound</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-[2px] text-[#67d85a]">✔</span>
                  <span>Wi-Fi And Bluetooth Connectivity</span>
                </li>
              </ul>

              <div className="mt-5 flex items-center gap-3 text-[12px] sm:text-[13px]">
                <span className="text-[#ffb13d]">★★★★★</span>
                <span className="rounded-full bg-[#ff7b24] px-3 py-1 font-semibold uppercase tracking-[0.12em] text-white">
                  BEST RATED
                </span>
              </div>

              <div className="mt-6 flex items-center gap-3 text-[12px] text-white/75 sm:text-[13px]">
                <span className="uppercase tracking-[0.14em] text-white/80">Available Colours</span>
                <span className="h-3 w-3 rounded-full bg-[#ff4b4b]" />
                <span className="h-3 w-3 rounded-full bg-[#ffb11f]" />
                <span className="h-3 w-3 rounded-full bg-[#f04f1e]" />
                <span className="h-3 w-3 rounded-full bg-[#111] ring-1 ring-white/30" />
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button className="rounded-[12px] bg-[#f14e5f] px-7 py-3 text-[13px] font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_12px_20px_rgba(0,0,0,0.24)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#ff5d70] sm:px-8 sm:py-4">
                  ORDER NOW
                </button>
                <button className="rounded-[12px] bg-[#ff7a1f] px-6 py-3 text-[13px] font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_12px_20px_rgba(0,0,0,0.24)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#ff8b39] sm:px-7 sm:py-4">
                  YOUR CUSTOMIZATION
                </button>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative mx-auto flex min-h-[430px] w-full max-w-[760px] items-center justify-center lg:min-h-[560px]">
                <button
                  aria-label="Previous product"
                  className="absolute left-1 top-1/2 z-20 -translate-y-1/2 text-[44px] leading-none text-[#ff7b2b] transition-transform duration-200 hover:scale-110 sm:left-0"
                >
                  ‹
                </button>
                <button
                  aria-label="Next product"
                  className="absolute right-1 top-1/2 z-20 -translate-y-1/2 text-[44px] leading-none text-[#ff7b2b] transition-transform duration-200 hover:scale-110 sm:right-0"
                >
                  ›
                </button>

                <div className="relative h-[270px] w-full max-w-[530px] sm:h-[360px] sm:max-w-[650px] lg:h-[420px] lg:max-w-[690px]">
                  <Image
                    src="/image1.jpg"
                    alt="JBL Boombox 3 Wi-Fi"
                    fill
                    priority
                    sizes="(max-width: 600px) 80vw, 600px"
                    className="object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.38)]"
                  />

                  <div className="absolute left-[10%] top-[16%] hidden lg:block">
                    <Callout label="Carry Handle" lineClass="w-16" />
                  </div>
                  <div className="absolute left-[24%] top-[26%] hidden lg:block">
                    <Callout label="Bluetooth" lineClass="w-12" />
                  </div>
                  <div className="absolute right-[23%] top-[11%] hidden lg:block">
                    <Callout label="Power Button" lineClass="w-20" align="right" />
                  </div>
                  <div className="absolute right-[29%] top-[22%] hidden lg:block">
                    <Callout label="Volume Up" lineClass="w-14" align="right" />
                  </div>
                  <div className="absolute right-[28%] top-[30%] hidden lg:block">
                    <Callout label="Pause Button" lineClass="w-16" align="right" />
                  </div>
                  <div className="absolute left-[33%] bottom-[24%] hidden lg:block">
                    <Callout label="Display Speaker" lineClass="w-20" />
                  </div>
                  <div className="absolute right-[18%] bottom-[10%] hidden lg:block">
                    <Callout label="Stand" lineClass="w-10" align="right" />
                  </div>
                  <div className="absolute top-[12%] left-[52%] hidden lg:block">
                    <Callout label="Volume Low" lineClass="w-12" />
                  </div>

                  <div className="absolute -bottom-5 left-1/2 hidden w-[82%] -translate-x-1/2 gap-2 lg:flex">
                    {thumbnails.map((item, index) => (
                      <div
                        key={item}
                        className={`relative h-11 flex-1 overflow-hidden rounded-[4px] border ${index === 5 ? "border-[#ff7b1f]" : "border-white/12"} bg-black/30 shadow-[0_8px_18px_rgba(0,0,0,0.25)]`}
                      >
                        <Image
                          src={item}
                          alt={`Thumbnail ${index + 1}`}
                          fill
                          sizes="96px"
                          className="object-cover opacity-90"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <svg
          className="absolute -bottom-px left-0 h-[86px] w-full"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,0 C180,75 360,98 720,92 C1040,86 1210,48 1440,54 L1440,100 L0,100 Z" fill="#8f8b97" />
        </svg>
      </section>

      <section className="bg-[#8f8b97] px-4 pb-16 pt-12 text-white sm:px-6 lg:px-10 lg:pb-20 lg:pt-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-end gap-x-2 uppercase tracking-[0.12em]">
            <h2 className="font-sans text-[clamp(2rem,4vw,3.85rem)] leading-none text-white">
              Noise Cancelling
            </h2>
            <span className="pb-1 font-sans text-[clamp(0.75rem,1.1vw,0.95rem)] text-[#ff7b24]">
              Headphones
            </span>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {cards.map((card, index) => (
              <article
                key={`${card.image}-${index}`}
                className={`${card.accent} relative min-h-[255px] overflow-hidden rounded-[4px] border border-black/10 p-4 shadow-[0_4px_10px_rgba(0,0,0,0.28)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_10px_18px_rgba(0,0,0,0.3)] sm:min-h-[286px]`}
              >
                <div className={`absolute right-50 top-[32%] h-28 w-28 rounded-full ${card.circle} opacity-100 sm:h-32 sm:w-32`} />
                <div className="relative z-10 flex h-full flex-col">
                  <h3 className="max-w-[12ch] text-[12px] font-bold uppercase tracking-[0.14em] sm:text-[13px]">
                    I KNOW WHAT I WANT
                  </h3>
                  <p className={`mt-2 max-w-[22ch] text-[10px] leading-[1.45] ${index === 0 ? "text-white/84" : "text-[#575757]"} sm:text-[11px]`}>
                    Lorem ipsum dolor sit amet consectetur. Cursus feugiat.
                    Nunc luctus in magna quis volutpat.
                  </p>
                  <div className="relative mt-auto flex flex-1 items-end justify-center pb-2">
                    <div className="relative h-[118px] w-[118px] sm:h-[140px] sm:w-[140px]">
                      <Image
                        src={card.image}
                        alt="Noise cancelling headphone"
                        fill
                        sizes="140px"
                        className="object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.2)]"
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center sm:mt-12">
            <button className="rounded-[8px] bg-[linear-gradient(90deg,#ff6c23_0%,#ff4d55_100%)] px-9 py-3 text-[12px] font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_10px_18px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110">
              VIEW MORE
            </button>
          </div>
        </div>
      </section>
    </section>
  );
}

function Callout({
  label,
  lineClass,
  align = "left",
}: {
  label: string;
  lineClass: string;
  align?: "left" | "right";
}) {
  return (
    <div className={`flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-[#ff8a43] ${align === "right" ? "flex-row-reverse" : ""}`}>
      <span className={lineClass + " h-px bg-[#ff8a43] opacity-90"} />
      <span>{label}</span>
    </div>
  );
}