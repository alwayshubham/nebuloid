import Image from "next/image";

const categories = [
  {
    title: "Home Theater",
    img: "/most/mst1.jpg",
    color: "bg-[#8f1e53]",
    frame: "h-[168px] w-[132px]",
    button: "3000 ₹",
    textScale: "text-[10px]",
    rating: 4,
    reviews: "2020 Reviews",
  },
  {
    title: "Speakers",
    img: "/most/mst2.jpg",
    color: "bg-[#6a6670]",
    frame: "h-[168px] w-[132px]",
    button: "3020 ₹",
    textScale: "text-[10px]",
    rating: 4,
    reviews: "2020 Reviews",
  },
  {
    title: "Headphone",
    img: "/most/mst3.jpg",
    color: "bg-[#ff5968]",
    frame: "h-[210px] w-[172px]",
    button: "2500 ₹",
    textScale: "text-[11px]",
    featured: true,
    rating: 5,
    reviews: "1050 Reviews",
  },
  {
    title: "Airbuds",
    img: "/most/mst4.jpg",
    color: "bg-[#e14d86]",
    frame: "h-[168px] w-[132px]",
    button: "3000 ₹",
    textScale: "text-[10px]",
    rating: 4,
    reviews: "2020 Reviews",
  },
  {
    title: "Clock Speaker",
    img: "/most/mst5.jpg",
    color: "bg-[#b64faf]",
    frame: "h-[168px] w-[132px]",
    button: "3000 ₹",
    textScale: "text-[10px]",
    rating: 4,
    reviews: "2020 Reviews",
  },
];

// 3 explicit columns for the staggered masonry look
// Left: narrow 27% — 2 cards — starts lower (mt offset)
// Middle: wide 46% — 3 cards — starts at top (tallest images)
// Right: narrow 27% — 3 cards — starts at top
const columns = [
  {
    marginTop: -70,   // px — left column drops down
    width: "27%",
    cards: [
      { title: "Speakers", img: "/most/mst2.jpg", imageHeightPx: 130, description: "Lorem Ipsum Dolor Sit Amet NLorem Ipsum Dolor Sit Amet Lorem Ipsum Dolor Sit." },
      { title: "Speakers", img: "/arrivals/arr1.jpg", imageHeightPx: 112, description: "Lorem Ipsum Dolor Sit Amet NLorem Ipsum Dolor Sit Amet Lorem Ipsum Dolor Sit." },
    ],
  },
  {
    marginTop: -130,
    width: "46%",
    cards: [
      { title: "Speakers", img: "/hero/pic2.jpg", imageHeightPx: 200, description: "Lorem Ipsum Dolor Sit Amet NLorem Ipsum Dolor Sit Amet Lorem Ipsum Dolor Sit." },
      { title: "Speakers", img: "/arrivals/arr5.jpg", imageHeightPx: 168, description: "Lorem Ipsum Dolor Sit Amet NLorem Ipsum Dolor Sit Amet Lorem Ipsum Dolor Sit." },
      { title: "Speakers", img: "/most/mst1.jpg", imageHeightPx: 152, description: "Lorem Ipsum Dolor Sit Amet NLorem Ipsum Dolor Sit Amet Lorem Ipsum Dolor Sit." },
    ],
  },
  {
    marginTop: -90,
    width: "27%",
    cards: [
      { title: "Speakers", img: "/arrivals/arr3.jpg", imageHeightPx: 124, description: "Lorem Ipsum Dolor Sit Amet NLorem Ipsum Dolor Sit Amet Lorem Ipsum Dolor Sit." },
      { title: "Speakers", img: "/arrivals/arr2.jpg", imageHeightPx: 136, description: "Lorem Ipsum Dolor Sit Amet NLorem Ipsum Dolor Sit Amet Lorem Ipsum Dolor Sit." },
      { title: "Speakers", img: "/hero/pic5.jpg", imageHeightPx: 116, description: "Lorem Ipsum Dolor Sit Amet NLorem Ipsum Dolor Sit Amet Lorem Ipsum Dolor Sit." },
    ],
  },
];

export default function PopularSection() {
  return (
    <section className="w-full">
      <section className="relative overflow-hidden bg-[#080808] pt-10 pb-20 text-white sm:pt-12 lg:pt-14">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.12),transparent_22%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.08),transparent_18%),radial-gradient(circle_at_50%_70%,rgba(255,255,255,0.05),transparent_28%)] opacity-60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] bg-[length:7px_7px] opacity-[0.08] mix-blend-screen"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center  px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-center gap-x-3 gap-y-4 mb-8 text-center uppercase">
            <h2 className="font-sans text-[clamp(1rem,2vw,2.8rem)] leading-none tracking-[0.18em] text-[#e9e8e3]">
              Most Popular
            </h2>
            <span className="pb-1 font-sans text-[clamp(0.8rem,1.35vw,1.05rem)] tracking-[0.18em] text-[#ff8b4d]">
              Categories
            </span>
          </div>

          <div className="mt-14 grid w-full max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-12 xl:gap-x-6">
            {categories.map((item) => (
              <article
                key={item.title}
                className={`relative mx-auto ${item.frame} ${
                  item.featured
                    ? "rounded-tl-[32px] rounded-tr-[90px] rounded-br-[32px] rounded-bl-[32px] z-10 -translate-y-5 scale-[1.06] shadow-[0_28px_45px_rgba(0,0,0,0.58)]"
                    : "rounded-tl-[24px] rounded-tr-[70px] rounded-br-[24px] rounded-bl-[24px] shadow-[0_22px_34px_rgba(0,0,0,0.45)]"
                } border border-white/10 ${item.color} px-3 pb-3.5 pt-4 ring-1 ring-white/10 backdrop-blur-[1px]`}
              >
                {/* Background overlay with matching inherited rounded corners */}
                <div className="absolute inset-0 rounded-[inherit] bg-[linear-gradient(180deg,rgba(255,255,255,0.12),transparent_35%,rgba(0,0,0,0.12))]" />
                
                {/* Floating Product Image - Pop out of background card */}
                <div
                  className={`absolute left-1/2 -translate-x-1/2 ${
                    item.featured
                      ? "-top-14 w-[132px] h-[100px]"
                      : "-top-10 w-[96px] h-[72px]"
                  } z-20 transition-transform duration-300 hover:scale-110`}
                >
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    sizes={item.featured ? "132px" : "96px"}
                    className="object-contain drop-shadow-[0_16px_20px_rgba(0,0,0,0.45)]"
                    priority={item.featured}
                  />
                </div>

                {/* Card Content positioned at the bottom */}
                <div className="relative flex h-full flex-col justify-end items-center">
                  <div className="w-full text-center">
                    <h3 className={`${item.featured ? "text-[14px] tracking-[0.14em]" : "text-[11px] tracking-[0.12em]"} font-bold uppercase text-white`}>
                      {item.title}
                    </h3>

                    <p className={`mt-0.5 text-[8px] leading-tight text-white/70`}>
                      {item.featured ? "Lorem Ipsum Dolor Lorem Ipsum Dolor" : "Lorem Ipsum Dolor"}
                    </p>
                  </div>

                  {/* Rating Stars & Price Button Row */}
                  <div className="mt-3 flex w-full items-end justify-between px-1">
                    <div className="text-left">
                      <div className="flex gap-[0.5px] text-[7px] text-white">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className={i < (item.rating ?? 4) ? "opacity-100" : "opacity-30"}>
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="mt-0.5 block text-[6px] font-medium text-white/50 whitespace-nowrap">
                        {item.reviews}
                      </span>
                    </div>

                    <button
                      className={`inline-flex items-center justify-center rounded-full bg-white px-2.5 py-1 font-extrabold text-black shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-transform hover:scale-105 ${item.textScale}`}
                    >
                      {item.button}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <button className="rounded-[14px] bg-[#ff5266] px-8 py-3.5 text-[14px] font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_18px_30px_rgba(255,82,102,0.38)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#ff5b71] sm:px-10 sm:py-4">
              View All
            </button>
          </div>
        </div>

        <svg
          className="absolute -bottom-px left-0 h-[118px] w-full"
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,0 C180,68 310,108 560,108 C820,108 970,18 1200,18 C1320,18 1380,30 1440,48 L1440,140 L0,140 Z"
            fill="#ff5a24"
          />
        </svg>
      </section>

      <section className="relative overflow-visible bg-[#ff5a24] pb-52 pt-24 text-white sm:pt-28 lg:pb-40 lg:pt-32">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.16),transparent_20%),radial-gradient(circle_at_76%_10%,rgba(255,255,255,0.1),transparent_18%),radial-gradient(circle_at_60%_76%,rgba(255,255,255,0.08),transparent_25%)] opacity-80"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_16%,rgba(0,0,0,0.04)_72%,rgba(0,0,0,0.08))] mix-blend-soft-light"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_0.9px,transparent_1px)] bg-[length:9px_9px] opacity-[0.15]"
        />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-8">
          <div className="flex items-start lg:pt-28">
            <div className="max-w-[490px]">
              <h1 className="max-w-[9ch] font-sans text-[clamp(1.5rem,3vw,3rem)] leading-[0.92] tracking-[-0.06em] text-white uppercase drop-shadow-[0_10px_18px_rgba(0,0,0,0.16)] sm:max-w-none">
                Our Audio Does It All
              </h1>

              <p className="mt-7 max-w-[430px] text-[15px] leading-8 text-white/88 sm:text-[17px]">
                Discover JBL&apos;s range of cutting-edge audio solutions to elevate your listening experience. From portable Bluetooth speakers to immersive sound systems, JBL delivers unparalleled sound quality.
              </p>
            </div>
          </div>

          <div className="lg:pt-4">
            {/* Desktop: explicit 3-column layout with inline styles to guarantee widths/heights */}
            <div className="hidden lg:flex items-start" style={{ gap: 16 }}>
              {columns.map((col, ci) => (
                <div
                  key={ci}
                  style={{ width: col.width, marginTop: col.marginTop, marginBottom: -140,flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 16 }}
                >
                  {col.cards.map((card, idx) => (
                    <article
                      key={`${ci}-${idx}`}
                      className="overflow-hidden rounded-[4px] border-[5px] border-white bg-[#080808] shadow-[0_20px_40px_rgba(0,0,0,0.55)] flex flex-col"
                    >
                      {/* Image — height set via inline style so it actually applies */}
                      <div className="relative w-full flex-shrink-0 overflow-hidden" style={{ height: card.imageHeightPx }}>
                        <Image
                          src={card.img}
                          alt={card.title}
                          fill
                          sizes={ci === 1 ? "360px" : "200px"}
                          className="object-cover"
                          priority={ci === 1 && idx === 0}
                        />
                      </div>
                      <div className="flex flex-col px-2.5 pb-2.5 pt-2">
                        <h3 className="text-[12px] font-bold leading-tight text-white">{card.title}</h3>
                        <p className="mt-1 text-[8.5px] leading-[1.55] text-white/50">{card.description}</p>
                        <a
                          href="#"
                          className="mt-1.5 inline-flex items-center gap-0.5 text-[9.5px] font-semibold text-[#ff8f2e] transition-colors hover:text-[#ffb15b]"
                        >
                          Show Speakers <span>→</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
            {/* Mobile fallback: simple 2-col grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
              {columns.flatMap((col) => col.cards).map((card, index) => (
                <article
                  key={index}
                  className="overflow-hidden rounded-[6px] border-[3px] border-white bg-[#080808] shadow-[0_18px_32px_rgba(0,0,0,0.45)] flex flex-col"
                >
                  <div className="relative w-full h-[140px] flex-shrink-0 overflow-hidden">
                    <Image
                      src={card.img}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col px-3 pb-3 pt-2.5">
                    <h3 className="text-[13px] font-bold leading-tight text-white">{card.title}</h3>
                    <p className="mt-1 text-[9px] leading-[1.6] text-white/50">{card.description}</p>
                    <a href="#" className="mt-2 text-[10px] font-semibold text-[#ff8f2e] hover:text-[#ffb15b]">
                      Show Speakers →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}