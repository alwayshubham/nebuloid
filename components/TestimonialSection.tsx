import Image from "next/image";

const dots = [true, false, false, false];

const deliveryTiles = [
  "from-[#ff2fb9] via-[#b526d7] to-[#6519a8]",
  "from-[#ff35a8] via-[#c21dd2] to-[#6a1aa9]",
  "from-[#ef3cb3] via-[#b21bcc] to-[#5c1da0]",
];

export default function TestimonialSection() {
  return (
    <section className="w-full overflow-hidden">
      <section className="relative overflow-hidden bg-[#111111] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(255,255,255,0.08),transparent_18%),radial-gradient(circle_at_82%_12%,rgba(255,255,255,0.04),transparent_16%),radial-gradient(circle_at_52%_72%,rgba(255,113,32,0.06),transparent_24%)] opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:6px_6px] opacity-[0.07]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_38%,rgba(0,0,0,0.22))]" />

        <div className="relative mx-auto max-w-[1440px] px-4 pb-16 pt-10 sm:px-6 lg:px-10 lg:pb-20 lg:pt-12">
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div className="flex justify-center lg:justify-start">
              <div className="relative mt-4 h-[235px] w-[196px] sm:h-[252px] sm:w-[210px] lg:h-[280px] lg:w-[230px]">
                <div className="absolute left-6 top-[-12px] h-full w-[66%] rounded-[3px] bg-[#ff590d] shadow-[0_14px_24px_rgba(0,0,0,0.28)]" />

                <div className="absolute left-0 top-0 h-full w-full rounded-[3px] bg-[#f5f5f5] p-2.5 shadow-[0_14px_28px_rgba(0,0,0,0.26)]">
                  <div className="relative h-[124px] w-full overflow-hidden rounded-[2px] bg-[#fff] sm:h-[132px]">
                    <Image
                      src="/arrivals/images.jpg"
                      alt="Mable Payne"
                      fill
                      priority
                      sizes="(max-width: 1024px) 180px, 210px"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="pt-3 text-center text-[#171717]">
                    <h3 className="text-[13px] font-extrabold uppercase tracking-[0.12em] sm:text-[14px]">
                      MABLE PAYNE
                    </h3>
                    <p className="mt-1 text-[11px] text-[#5b5b5b] sm:text-[12px]">
                      Manager
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative pt-2 lg:pt-0">
              <div className="mb-3 flex items-center gap-3">
                <div className="h-px flex-1 bg-white/85" />
                <div className="flex items-center gap-2">
                  <span className="text-[14px] text-white/90">✈</span>
                  <h2 className="text-[clamp(1.9rem,3vw,3.1rem)] font-extrabold uppercase leading-none tracking-[0.02em] text-white">
                    Client Reviews
                  </h2>
                </div>
              </div>

              <div className="relative mt-4 max-w-[530px]">
                <span className="absolute -left-1 top-1 text-[clamp(3rem,5vw,4.8rem)] leading-none text-[#ff7747] sm:-left-2">
                  “
                </span>
                <p className="pl-8 text-[10px] leading-[1.35] tracking-[0.02em] text-white/62 sm:pl-10 sm:text-[11px] sm:leading-[1.5]">
                  Lorem ipsum dolor sit amet consectetur. Odit maiores non,
                  tempora laboriosam corporis magnam assumenda perspiciatis
                  doloremque officiis. Consequatur, libero! Lorem ipsum dolor
                  sit amet consectetur. Odit maiores non, tempora laboriosam
                  corporis magnam assumenda perspiciatis doloremque officiis.
                </p>
                <span className="absolute -bottom-3 right-0 text-[clamp(3.4rem,5vw,5rem)] leading-none text-[#ff7747]">
                  ”
                </span>
              </div>

              <div className="mt-10 flex justify-center gap-3 lg:justify-start">
                {dots.map((active, index) => (
                  <span
                    key={index}
                    className={`h-1.5 w-1.5 rounded-full ${active ? "bg-white" : "bg-white/45"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#ff5a2a] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.16),transparent_18%),radial-gradient(circle_at_82%_12%,rgba(255,255,255,0.08),transparent_15%),radial-gradient(circle_at_58%_72%,rgba(255,255,255,0.08),transparent_24%)] opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[length:8px_8px] opacity-[0.12]" />
        <div className="absolute inset-x-0 top-0 h-20 bg-[linear-gradient(180deg,rgba(255,255,255,0.2),transparent)]" />

        <div className="relative mx-auto max-w-[1440px] px-4 pb-16 pt-14 sm:px-6 lg:px-10 lg:pb-20 lg:pt-16">
          <div className="mx-auto max-w-[1120px] rounded-[24px] bg-[linear-gradient(135deg,#cf1d9e_0%,#9821c7_36%,#5f2abf_100%)] px-5 py-6 shadow-[0_22px_34px_rgba(0,0,0,0.22)] sm:px-8 sm:py-8 lg:flex lg:items-center lg:justify-between lg:gap-8 lg:px-12 lg:py-10">
            <div className="relative flex flex-col gap-4 lg:max-w-[54%]">
              <h2 className="max-w-[13ch] text-[clamp(1.5rem,3vw,2.8rem)] font-extrabold uppercase leading-[1.02] tracking-[0.02em] text-white sm:max-w-none">
                ORDER YOUR FAVOURITE PRODUCT
              </h2>

              <div className="space-y-1 text-[clamp(1.1rem,2vw,2rem)] font-medium leading-[1.1] tracking-[0.08em] text-white sm:space-y-2">
                <div>24 Hours Fast</div>
                <div>Delivery Challenge</div>
              </div>

              <button className="mt-2 w-fit rounded-[8px] bg-[linear-gradient(180deg,#ff6b2d_0%,#f24d37_100%)] px-7 py-3 text-[12px] font-extrabold uppercase tracking-[0.14em] text-white shadow-[0_12px_18px_rgba(0,0,0,0.2)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110">
                ORDER NOW
              </button>

              <div className="absolute -top-3 right-2 hidden rotate-[-12deg] text-[12px] font-semibold italic tracking-[0.12em] text-white/90 lg:block" style={{ fontFamily: "cursive" }}>
                DELIVERY
              </div>
            </div>

            <div className="relative mt-8 flex items-end justify-center lg:mt-0 lg:min-h-[250px] lg:flex-1">
              <div className="absolute left-[8%] top-[14%] hidden h-16 w-16 rounded-[8px] bg-white/15 blur-[0.5px] lg:block" />
              <div className="absolute left-[18%] top-[36%] hidden h-8 w-14 rounded-[4px] bg-[#ffcb9a] shadow-[0_8px_12px_rgba(0,0,0,0.18)] lg:block" />
              <div className="absolute right-[16%] top-[20%] hidden h-10 w-10 rotate-[-14deg] rounded-full bg-white/85 lg:block" />

              <div className="relative h-[210px] w-full max-w-[340px] sm:h-[250px] sm:max-w-[420px] lg:h-[300px] lg:max-w-[500px]">
                <div className="absolute right-[12%] top-[18%] z-20 rotate-[-12deg] rounded-full bg-[#f2d21b] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#7a1c00] shadow-[0_8px_14px_rgba(0,0,0,0.2)] sm:text-[11px]">
                  Delivery
                </div>

                <div className="absolute left-[4%] bottom-[18%] z-10 h-16 w-16 rounded-md bg-[#ffaf4b] shadow-[0_8px_14px_rgba(0,0,0,0.18)] sm:h-20 sm:w-20" />
                <div className="absolute left-[13%] bottom-[16%] z-10 h-14 w-14 rounded-md bg-[#ffd17a] shadow-[0_8px_14px_rgba(0,0,0,0.14)] sm:h-16 sm:w-16" />
                <div className="absolute right-[12%] bottom-[18%] z-10 h-20 w-20 rounded-[10px] bg-[#d59c66] shadow-[0_8px_14px_rgba(0,0,0,0.18)] sm:h-24 sm:w-24" />

                <div className="absolute left-[20%] bottom-[4%] h-5 w-[58%] rounded-full bg-black/18 blur-md" />

                <div className="absolute left-[23%] bottom-[6%] h-[150px] w-[200px] rounded-[42%] bg-[radial-gradient(circle_at_50%_18%,#fffae2_0%,#f6cfbf_18%,#ef7f62_46%,#c5363f_72%,#7f1f69_100%)] shadow-[0_18px_28px_rgba(0,0,0,0.25)] sm:h-[182px] sm:w-[250px] lg:left-[19%] lg:h-[216px] lg:w-[302px]" />
                <div className="absolute left-[39%] bottom-[30%] h-9 w-9 rounded-full bg-[#f9d9c7] shadow-[0_8px_14px_rgba(0,0,0,0.18)] sm:h-11 sm:w-11" />
                <div className="absolute left-[46%] bottom-[36%] h-12 w-12 rounded-full bg-[#f2e3d2] shadow-[0_8px_14px_rgba(0,0,0,0.18)] sm:h-14 sm:w-14" />
                <div className="absolute left-[47%] bottom-[44%] h-24 w-7 rounded-[18px] bg-[#fffcf3] shadow-[0_10px_16px_rgba(0,0,0,0.16)] sm:h-28 sm:w-8" />
                <div className="absolute left-[30%] bottom-[28%] h-5 w-16 rounded-full bg-[#a71b1f] shadow-[0_8px_14px_rgba(0,0,0,0.16)] sm:w-20" />
                <div className="absolute left-[47%] bottom-[18%] h-4 w-20 rounded-full bg-[#8b1214] shadow-[0_8px_14px_rgba(0,0,0,0.16)] sm:w-24" />
                <div className="absolute right-[31%] bottom-[20%] h-4 w-4 rounded-full bg-[#fffcf3] shadow-[0_8px_14px_rgba(0,0,0,0.16)]" />
                <div className="absolute right-[21%] bottom-[11%] h-10 w-10 rounded-full border-[6px] border-[#2c1812] bg-[#f0dcc8] shadow-[0_10px_18px_rgba(0,0,0,0.24)] sm:h-12 sm:w-12" />
                <div className="absolute right-[16%] bottom-[10%] h-12 w-12 rounded-full border-[7px] border-[#2a1711] bg-[#f2decf] shadow-[0_10px_18px_rgba(0,0,0,0.24)] sm:h-14 sm:w-14" />
                <div className="absolute left-[22%] bottom-[24%] h-2 w-[38%] rounded-full bg-[#ff3b2f] shadow-[0_8px_12px_rgba(0,0,0,0.16)]" />
                <div className="absolute left-[40%] bottom-[52%] h-20 w-2 rounded-full bg-[#b01a1f] rotate-[22deg] sm:h-24" />
                <div className="absolute left-[44%] bottom-[60%] h-16 w-2 rounded-full bg-[#ffdfc9] rotate-[18deg] sm:h-20" />
                <div className="absolute left-[50%] bottom-[66%] h-10 w-10 rounded-full border-[5px] border-[#ff8d6c] bg-transparent shadow-[0_0_0_8px_rgba(255,255,255,0.03)]" />
                <div className="absolute left-[57%] bottom-[49%] h-11 w-10 rounded-[45%] bg-[#f24b39] shadow-[0_8px_14px_rgba(0,0,0,0.18)]" />
                <div className="absolute left-[58%] bottom-[58%] h-10 w-8 rounded-[40%] bg-[#ffe5cb] shadow-[0_8px_14px_rgba(0,0,0,0.12)]" />
                <div className="absolute left-[59%] bottom-[46%] h-24 w-16 rounded-[18px] bg-[#e74b3b] shadow-[0_8px_14px_rgba(0,0,0,0.18)] sm:h-28 sm:w-20" />
                <div className="absolute left-[70%] bottom-[30%] h-14 w-18 rounded-[12px] bg-[#e6b277] shadow-[0_10px_18px_rgba(0,0,0,0.18)] sm:h-16 sm:w-20" />
                <div className="absolute left-[65%] bottom-[31%] h-10 w-16 rounded-[10px] bg-[#f0c08c] shadow-[0_10px_18px_rgba(0,0,0,0.18)] sm:h-12 sm:w-20" />
                <div className="absolute left-[36%] bottom-[6%] h-12 w-12 rounded-full border-[8px] border-[#2d1411] bg-[#f7e7d7] shadow-[0_10px_18px_rgba(0,0,0,0.22)] sm:h-16 sm:w-16" />
                <div className="absolute left-[67%] bottom-[5%] h-12 w-12 rounded-full border-[8px] border-[#2d1411] bg-[#f7e7d7] shadow-[0_10px_18px_rgba(0,0,0,0.22)] sm:h-16 sm:w-16" />
                <div className="absolute left-[29%] top-[18%] h-4 w-4 rounded-full bg-[#fff1de] shadow-[0_0_0_4px_rgba(255,255,255,0.1)]" />
                <div className="absolute left-[48%] top-[16%] h-4 w-4 rounded-full bg-[#fff1de] shadow-[0_0_0_4px_rgba(255,255,255,0.1)]" />
              </div>
            </div>
          </div>

          <div className="mt-2 flex justify-center lg:mt-0">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {deliveryTiles.map((gradient, index) => (
                <div
                  key={gradient}
                  className={`relative h-5 rounded-full bg-gradient-to-r ${gradient} opacity-80 blur-[18px] ${index === 0 ? "w-20" : index === 1 ? "w-24" : "w-16"}`}
                />
              ))}
            </div>
          </div>
        </div>

        <svg
          className="absolute -bottom-px left-0 h-[70px] w-full"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,0 C180,90 330,100 720,100 C1050,100 1230,32 1440,48 L1440,100 L0,100 Z" fill="#ff5a2a" />
        </svg>
      </section>

      <section className="bg-[#ff5a2a] px-4 pb-12 pt-10 text-white sm:px-6 lg:px-10 lg:pb-16 lg:pt-12">
        <div className="mx-auto max-w-[1440px] text-center">
          <h2 className="text-[clamp(1.8rem,3.2vw,3rem)] font-extrabold uppercase leading-none tracking-[0.02em] text-white">
            COMMING SOON
          </h2>
          <p className="mx-auto mt-4 max-w-[620px] text-[10px] leading-[1.8] text-white/88 sm:text-[11px]">
            Lorem ipsum dolor sit amet consectetur. Platea vitae ultricies eu aenean. Urna ut tortor tellus lectus hac dictumst lectus. Ipsum ut pharetra proin faucibus pellentesque nec fermentum nunc.
          </p>
        </div>
      </section>
    </section>
  );
}