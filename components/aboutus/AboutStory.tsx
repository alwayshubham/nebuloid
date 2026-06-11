import Image from "next/image";

export default function AboutStory() {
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
      <section className="relative bg-[#0d0d0d] py-28 overflow-hidden">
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

        <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center px-6">

          {/* Left */}
          <div>
            <h2 className="text-6xl md:text-8xl font-black uppercase leading-[0.85] tracking-tighter text-white">
              FIND<br />
              YOUR<br />
              <span className="text-[#ff5b2d]">TRUE</span><br />
              SOUND
            </h2>
          </div>

          {/* Right */}
          <div>
            <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed md:leading-[2.2rem] tracking-wide select-none">
              JBL Has Always Believed That Sound Should Be An Open Stage. A Place Of Free Expression Where Voices Are Heard. Without Restrictions. Without Limitations. That’s Why We Surface And Celebrate The Unfiltered Self-Expression Of Courageous Artists, Creators, And Performers. JBL Is Here To Help You Express Your True Self, So You Can Experience The Joy And Excitement Of Being You.
            </p>
          </div>

        </div>

      </section>

      {/* History Section */}
      <section className="relative bg-[#ff5b2d] pt-32 pb-24 overflow-visible">
        
        {/* Wavy curved top divider separating dark top from orange history */}
        <div className="absolute top-0 left-0 w-full overflow-hidden line-height-0 -translate-y-[98%] pointer-events-none">
          <svg 
            viewBox="0 0 1440 120" 
            preserveAspectRatio="none" 
            className="w-full h-[80px] fill-[#ff5b2d]"
          >
            <path d="M0,80 C360,130 1080,30 1440,90 L1440,120 L0,120 Z" />
          </svg>
        </div>

        {/* Concrete texture overlay for history section */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-25 mix-blend-overlay"
          style={{ filter: 'url(#noiseFilter)' }}
        />
        <div 
          className="absolute inset-0 pointer-events-none opacity-30 bg-gradient-to-b from-black/10 via-transparent to-black/20"
        />

        <div className="relative z-10 max-w-6xl mx-auto text-center px-4">

          <h2 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tight">
            OUR HISTORY
          </h2>

          <h3 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-wider mt-4">
            75 YEARS OF JBL SOUND
          </h3>

          {/* Rotated & Tilted Image Cards */}
          <div className="grid md:grid-cols-2 gap-10 mt-16 max-w-5xl mx-auto px-4">

            <div className="relative group overflow-hidden rounded-xl shadow-2xl transition-all duration-500 transform rotate-[-2deg] hover:rotate-0 hover:scale-102 bg-black/10 p-2.5 border border-white/15">
              <Image
                src="/ss1.png"
                alt="JBL Retro Speaker History"
                width={600}
                height={380}
                className="rounded-lg object-cover w-full h-[280px] md:h-[320px]"
                priority
              />
            </div>

            <div className="relative group overflow-hidden rounded-xl shadow-2xl transition-all duration-500 transform rotate-[1.5deg] hover:rotate-0 hover:scale-102 bg-black/10 p-2.5 border border-white/15">
              <Image
                src="/ss3.png"
                alt="JBL Wireless Earbuds"
                width={600}
                height={380}
                className="rounded-lg object-cover w-full h-[280px] md:h-[320px]"
                priority
              />
            </div>

          </div>

          {/* Slider controls / Year selection */}
          <div className="mt-16 select-none">
            
            <div className="flex items-center justify-center gap-8">
              <button 
                type="button"
                className="text-white/60 hover:text-white transition-colors text-4xl font-light cursor-pointer focus:outline-none"
              >
                &lt;
              </button>

              <h3 className="text-white text-5xl md:text-6xl font-black tracking-wider">
                2024
              </h3>

              <button 
                type="button"
                className="text-white/60 hover:text-white transition-colors text-4xl font-light cursor-pointer focus:outline-none"
              >
                &gt;
              </button>
            </div>

            <h4 className="text-white text-xl md:text-2xl font-black mt-6 uppercase tracking-wider">
              IN TUNE WITH THE ENVIRONMENT
            </h4>

            <p className="text-white/90 max-w-3xl mx-auto mt-6 text-base md:text-lg leading-relaxed font-medium px-4">
              Introducing The JBL Clip 4 And Go 3 In An Eco-Friendly Material Made From 90% Post-Consumer Recycled Plastic. It's Part Of Our Ongoing Plan To Redesign Our Products And Packaging As We Move Towards Becoming Carbon Neutral.
            </p>

          </div>

        </div>

      </section>
    </>
  );
}