import Image from "next/image";

const tabs = [
  "Bluetooth",
  "Headphones",
  "Gaming",
  "Home",
  "Specialty",
  "Car",
  "Toyota",
];

export default function OfferFeatures() {
  return (
    <>
      {/* Noise filter definitions for concrete texture */}
      <svg className="absolute w-0 h-0 hidden" aria-hidden="true">
        <filter id="noiseFilter">
          <feTurbulence 
            type="fractalNoise" 
            baseFrequency="0.75" 
            numOctaves="3" 
            stitchTiles="stitch" 
          />
          <feColorMatrix 
            type="matrix" 
            values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0   0 0 0 0.12 0" 
          />
        </filter>
      </svg>

      {/* Top Section */}
      <section className="relative bg-[#0d0d0d] pt-24 pb-36 overflow-hidden">
        {/* Concrete Slate Texture Overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{ filter: 'url(#noiseFilter)' }}
        />
        <div 
          className="absolute inset-0 pointer-events-none opacity-60 mix-blend-multiply"
          style={{
            backgroundImage: 'radial-gradient(circle at 50% 50%, #1e1e1e 0%, #080808 100%)'
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4">

          {/* Heading */}
          <div className="text-center">

            <h2 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tight">
              WHAT WE OFFER
            </h2>

            <p className="text-gray-300 mt-4 text-base md:text-lg font-medium tracking-wide">
              Any Way You Want To Listen, We Got You.
            </p>

          </div>

          {/* Tabs */}
          <div className="flex justify-center mt-10 px-4">

            <div className="bg-[#cccccc] flex flex-wrap gap-1 p-1.5 rounded-lg max-w-full overflow-x-auto shadow-md">

              {tabs.map((tab, index) => (
                <button
                  key={index}
                  type="button"
                  className={`px-5 py-2.5 text-sm md:text-base font-extrabold transition-all duration-300 rounded-md cursor-pointer ${
                    index === 0
                      ? "bg-[#ff7d50] text-black shadow-sm"
                      : "text-[#2e2e2e] hover:bg-black/5 hover:text-black"
                  }`}
                >
                  {tab}
                </button>
              ))}

            </div>

          </div>

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mt-20 max-w-5xl mx-auto px-4">

            {/* Left */}
            <div className="flex flex-col items-start text-left">

              <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-wider">
                BLUETOOTH SPEAKER
              </h3>

              <p className="text-gray-400 mt-6 text-base md:text-lg leading-relaxed md:leading-8 tracking-wide">
                Lorem Ipsum Dolor Sit Amet Lorem Ipsum Dolor Sit Amet
              </p>

              <button 
                type="button" 
                className="mt-8 px-8 py-3 bg-[#ff5b2d] hover:bg-[#e04f25] text-white font-extrabold text-sm rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer uppercase tracking-widest focus:outline-none"
              >
                LEARN MORE
              </button>

            </div>

            {/* Right */}
            <div className="relative group overflow-hidden rounded-xl shadow-2xl border border-white/10 p-1 bg-black/10">
              <Image
                src="/ss1.png"
                alt="Offer Features"
                width={700}
                height={400}
                className="rounded-lg object-cover w-full h-[260px] md:h-[320px] transition-transform duration-700 group-hover:scale-105"
                priority
              />
            </div>

          </div>

        </div>

        {/* Wavy bottom divider transitioning into next section */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden line-height-0 translate-y-[2px] pointer-events-none z-10">
          <svg 
            viewBox="0 0 1440 120" 
            preserveAspectRatio="none" 
            className="w-full h-[60px] fill-[#ff5b2d]"
          >
            <path d="M0,80 C360,130 1080,30 1440,90 L1440,120 L0,120 Z" />
          </svg>
        </div>

      </section>
    </>
  );
}