"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let animId: number;
    let t = 0;

    const ribbons = [
      {
        baseY: 0.75, amp1: 0.14, amp2: 0.04,
        freq1: 0.008, freq2: 0.013,
        speed1: 0.006, speed2: 0.009,
        lines: 36, spread: 0.08,
        colors: ["#e84010", "#d03010", "#c02808", "#b82000"],
        alpha: 0.55,
      },
      {
        baseY: 0.82, amp1: 0.18, amp2: 0.08,
        freq1: 0.009, freq2: 0.015,
        speed1: 0.005, speed2: 0.008,
        lines: 40, spread: 0.22,
        colors: ["#ff7020", "#ee5810", "#d84008", "#c03000"],
        alpha: 0.45,
      },
      {
        baseY: 0.55, amp1: 0.16, amp2: 0.12,
        freq1: 0.007, freq2: 0.011,
        speed1: 0.007, speed2: 0.010,
        lines: 30, spread: 0.17,
        colors: ["#cc2808", "#b82000", "#a81800", "#981000"],
        alpha: 0.50,
      },
      {
        baseY: 0.35, amp1: 0.14, amp2: 0.09,
        freq1: 0.010, freq2: 0.014,
        speed1: 0.004, speed2: 0.007,
        lines: 26, spread: 0.14,
        colors: ["#ff9040", "#f07020", "#e05010", "#d04000"],
        alpha: 0.35,
      },
    ];

    function resize() {
      canvas!.width = canvas!.offsetWidth;
      canvas!.height = canvas!.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function waveY(x: number, rb: typeof ribbons[0], i: number, tt: number) {
      const W = canvas!.width;
      const H = canvas!.height;
      const frac = i / (rb.lines - 1);
      const offsetY = (frac - 0.5) * rb.spread * H;
      return (
        rb.baseY * H +
        offsetY +
        Math.sin(x * rb.freq1 + tt * rb.speed1 + frac * 1.2) * rb.amp1 * H +
        Math.sin(x * rb.freq2 + tt * rb.speed2 * 1.3 + frac * 2.1) * rb.amp2 * H
      );
    }

    function drawBg() {
      const W = canvas!.width;
      const H = canvas!.height;
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#8b2a10");
      g.addColorStop(0.4, "#5a1a10");
      g.addColorStop(1, "#3a0e28");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    function draw() {
      const W = canvas!.width;
      drawBg();
      t++;

      for (const rb of ribbons) {
        for (let i = 0; i < rb.lines; i++) {
          const frac = i / (rb.lines - 1);
          const ci = Math.min(
            Math.floor(frac * (rb.colors.length - 1)),
            rb.colors.length - 1
          );
          ctx.beginPath();
          ctx.strokeStyle = rb.colors[ci];
          ctx.globalAlpha = rb.alpha * (0.5 + 0.5 * Math.sin(frac * Math.PI));
          ctx.lineWidth = 1;
          for (let x = 0; x <= W; x += 4) {
            const y = waveY(x, rb, i, t);
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative overflow-hidden min-h-screen z-20">

      {/* Animated ribbon canvas — handles its own gradient bg */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Content */}
      <div className="relative max-w-[1400px] mt-20 mx-auto px-20 h-[85vh] flex items-center">

        {/* Left */}
        <div className="w-[80%] text-white">

          <h1 className="text-[35px] leading-tight font-semibold uppercase">
            Just Put The Headphones On,
            <br />
            And Go With The Flow!
          </h1>

          <p className="mt-8 text-gray-300 text-2xl">
            Lorem ipsum dolor sit amet consectetur.
            Ac tempor eu mollis nascetur convallis
            viverra lorem.
          </p>

          <button
            className="
    mt-10
    px-12
    py-3
    rounded-[14px]
    border border-[#d06a28]
    bg-gradient-to-b
    from-[#d65a20]
    via-[#8b2020]
    to-[#5b1528]
    text-white
    text-lg
    font-extrabold
    shadow-lg
    hover:brightness-110
    transition
  "
          >
            ORDER NOW
          </button>

        </div>

        {/* Center Image */}
        <div className="relative w-137.5 h-137.5 shrink-0 bg-transparent">

          <Image
            src="/hero/pic1.png"
            alt="Headphone"
            fill
            className="object-contain"
          />

        </div>

        {/* Right Side Gallery */}
        <div className="w-[15%] flex flex-col items-end gap-3">

          <div className="w-16 h-16 rounded-lg border-2 border-pink-400 overflow-hidden bg-white">
            <Image src="/hero/pic2.jpg" alt="Headphone thumbnail 2" width={80} height={80} className="w-full h-full object-cover" />
          </div>

          <div className="w-16 h-16 rounded-lg border-2 border-pink-400 overflow-hidden bg-white">
            <Image src="/hero/pic3.jpg" alt="Headphone thumbnail 3" width={80} height={80} className="w-full h-full object-cover" />
          </div>

          <div className="w-16 h-16 rounded-lg border-2 border-pink-400 overflow-hidden bg-white">
            <Image src="/hero/pic4.jpg" alt="Headphone thumbnail 4" width={80} height={80} className="w-full h-full object-cover" />
          </div>

          <div className="w-16 h-16 rounded-lg border-2 border-pink-400 overflow-hidden bg-white">
            <Image src="/hero/pic5.jpg" alt="Headphone thumbnail 5" width={80} height={80} className="w-full h-full object-cover" />
          </div>

        </div>

      </div>

      {/* Slider Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4">

        <div className="w-3 h-3 rounded-full bg-white"></div>
        <div className="w-3 h-3 rounded-full bg-gray-500"></div>
        <div className="w-3 h-3 rounded-full bg-gray-500"></div>


      </div>

    </section>
  );
}