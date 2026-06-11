import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const cities = [
  "New York",
  "Paris",
  "Rome",
  "London",
  "Athens",
  "India",
];

export default function FooterSection() {
  return (
    <footer className="overflow-hidden">
      <section className="relative overflow-hidden bg-[#ff5a2a] px-4 pb-20 pt-8 text-white sm:px-6 lg:px-10 lg:pb-24 lg:pt-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_16%,rgba(255,255,255,0.18),transparent_18%),radial-gradient(circle_at_82%_10%,rgba(255,255,255,0.08),transparent_16%),radial-gradient(circle_at_56%_78%,rgba(255,255,255,0.08),transparent_24%)] opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[length:8px_8px] opacity-[0.12]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_18%,rgba(0,0,0,0.06))] mix-blend-soft-light" />

        <div className="relative mx-auto flex max-w-[1440px] flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="max-w-[560px] text-center lg:pl-6 lg:text-left xl:pl-10">
            <h2 className="max-w-[12ch] text-[clamp(2rem,4vw,3.85rem)] font-extrabold uppercase leading-[0.95] tracking-[0.02em] text-white sm:max-w-none">
              Sign Up For The Latest
              <br />
              JBL News & Offers!
            </h2>

            <button className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium text-white/85 transition-opacity hover:opacity-100 sm:text-[12px]">
              View Our Privacy Policy <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="relative w-full max-w-[360px] rounded-[6px] bg-[#171717] px-6 py-5 shadow-[0_20px_34px_rgba(0,0,0,0.3)] sm:px-8 sm:py-6 lg:mr-10 lg:max-w-[390px]">
            <h3 className="text-center text-[clamp(1.1rem,2.5vw,1.9rem)] font-extrabold uppercase tracking-[0.12em] text-white">
              SIGN UP
            </h3>

            <div className="mt-5 space-y-4 sm:mt-6">
              <input
                type="email"
                placeholder="email"
                className="w-full border-b border-white/32 bg-transparent py-2 text-[13px] text-white outline-none placeholder:text-white/45"
              />

              <input
                type="password"
                placeholder="password"
                className="w-full border-b border-white/32 bg-transparent py-2 text-[13px] text-white outline-none placeholder:text-white/45"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 text-[10px] text-white/65 sm:text-[11px]">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-[#ff6a2a]" />
                Remember Me
              </label>

              <button className="transition-colors hover:text-white">
                Forget Password
              </button>
            </div>

            <button className="mt-6 w-full rounded-[7px] bg-[linear-gradient(180deg,#ff6b2d_0%,#ff4f42_100%)] py-2.5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-white shadow-[0_10px_18px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110">
              ORDER NOW
            </button>

            <p className="mt-2 text-center text-[8px] uppercase tracking-[0.18em] text-white/35">
              Always Have An Account
            </p>
          </div>
        </div>

        <svg
          className="absolute -bottom-px left-0 h-[110px] w-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,24 C190,118 390,116 720,102 C1040,88 1220,20 1440,42 L1440,120 L0,120 Z" fill="#111111" />
        </svg>
      </section>

      <section className="relative overflow-hidden bg-[#111111] px-4 pb-16 pt-16 text-white sm:px-6 lg:px-10 lg:pb-20 lg:pt-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_10%,rgba(255,255,255,0.08),transparent_14%),radial-gradient(circle_at_72%_22%,rgba(255,255,255,0.05),transparent_18%),radial-gradient(circle_at_48%_70%,rgba(255,100,36,0.1),transparent_24%)] opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[length:6px_6px] opacity-[0.06]" />

        <div className="relative mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-4 border-b border-white/12 pb-8 text-[10px] text-white/86 sm:gap-x-7 lg:gap-x-12">
            {cities.map((city) => (
              <CityItem key={city} label={city} />
            ))}
          </div>

          <div className="relative mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.9fr_0.9fr_1fr_1fr] lg:gap-8">
            <div>
              <div className="inline-flex bg-[#ff621f] px-2.5 py-1 text-[2.3rem] font-extrabold leading-none tracking-[-0.06em] text-white shadow-[0_10px_20px_rgba(0,0,0,0.15)]">
                JBL
              </div>

              <p className="mt-5 max-w-[240px] text-[10px] leading-[1.8] text-white/60 sm:text-[11px]">
                The call center is open on weekdays
                <br />
                from 9 AM to 2 PM and weekends
                <br />
                from 8 AM to 10 PM.
              </p>

              <div className="mt-5 space-y-1.5 text-[10px] text-white/70">
                <div>+91 4352238886</div>
                <div>Abc12@gmail.com</div>
              </div>

              <div className="mt-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff6a2a]">
                  Follow Us
                </div>
                <div className="mt-4 flex items-center gap-4 text-[15px] text-white/72">
                  <FaFacebookF />
                  <FaInstagram />
                  <FaTwitter />
                  <FaLinkedinIn />
                  <FaYoutube />
                </div>
              </div>
            </div>

            <FooterColumn
              title="SHOP"
              items={["Featured", "Headphone", "Gaming", "Speaker", "Soundbars", "Professional", "User Zones"]}
            />

            <FooterColumn
              title="SUPPORT"
              items={[
                "Order Status",
                "Bulk Purchase Program",
                "Bulk Authentic",
                "Product Support",
                "Shipping & Delivery Policy",
                "Cancellation & Refund Policy",
                "Service Center",
                "Brand Stores",
              ]}
            />

            <FooterColumn
              title="ABOUT US"
              items={[
                "Harman International",
                "Privacy Policy",
                "Cookie Policy",
                "Cookie Setting",
                "Warranty Policy",
                "Why Buy Direct",
                "JBL Sound Partners",
              ]}
            />

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff6a2a]">
                PRODUCT SUPPORT
              </h3>

              <p className="mt-4 max-w-[260px] text-[10px] leading-[1.8] text-white/58">
                Manufactured By:
                <br />
                Harman International Industries.
                <br />
                Imported By:
                <br />
                Harman International India Pvt Ltd.
                <br />
                Speaker Support:
                <br />
                Harman International India Pvt Ltd.
              </p>
            </div>
          </div>

          <div className="mt-12 flex items-end justify-between gap-6 border-t border-white/10 pt-6">
            <div>
              <p className="text-[9px] text-white/48 sm:text-[10px]">
                © 2024 ALL RIGHTS RESERVED
              </p>

              <div className="mt-5 flex items-center gap-3 text-[9px] uppercase tracking-[0.18em] text-white/22 sm:gap-4">
                <span>Designed</span>
                <span>by</span>
                <span>JBL</span>
                <span>Studio</span>
              </div>
            </div>

            <div className="relative flex items-end">
              <div className="absolute -left-10 -top-8 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(255,102,32,0.2),transparent_62%)]" />
              <span className="text-[clamp(4.5rem,10vw,8rem)] font-extrabold leading-none tracking-[-0.08em] text-[#ff621f] drop-shadow-[0_10px_0_rgba(0,0,0,0.45)]">
                JBL
              </span>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}

function CityItem({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 text-center text-white/85">
      <div className="relative h-7 w-7 opacity-90">
        <div className="absolute left-1/2 top-[2px] h-[22px] w-[2px] -translate-x-1/2 bg-white" />
        <div className="absolute bottom-0 left-0 h-2.5 w-full rounded-t-full border border-white/85" />
        <div className="absolute left-1/2 top-[8px] h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-white/85" />
      </div>
      <span className="text-[10px] font-medium tracking-[0.12em]">{label}</span>
    </div>
  );
}

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff6a2a]">
        {title}
      </h3>
      <ul className="mt-4 space-y-2 text-[10px] leading-[1.6] text-white/58 sm:text-[11px]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}