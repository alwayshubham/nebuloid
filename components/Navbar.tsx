"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
} from "react-icons/fi";
import { FaUser } from "react-icons/fa";
import Image from "next/image";

const menuItems = [
  { name: "HOME", href: "/" },
  { name: "PRODUCT", href: "/product" },
  { name: "SERVICE", href: "/service" },
  { name: "ABOUT US", href: "/about" },
  { name: "CONTACT US", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav 
      className="w-[90%] mx-auto rounded-[20px] relative z-20 shadow-2xl border border-white/10 overflow-hidden"
      style={{
        background: 'linear-gradient(90deg, #8a0e82 0%, #080808 14%, #080808 86%, #8a0e82 100%)'
      }}
    >
      <div className="px-8 h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center">
          <Link href="/">
            <Image src="/logo.png" alt="JBL logo" width={72} height={40} priority className="cursor-pointer" />
          </Link>
        </div>

        {/* Menu */}
        <ul className="flex items-center gap-10 md:gap-14 text-white uppercase text-xs md:text-sm tracking-widest font-extrabold select-none">
          {menuItems.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.name} className="relative duration-200">
                <Link 
                  href={item.href}
                  className={`flex items-center gap-1.5 transition-colors duration-300 font-extrabold cursor-pointer ${
                    active 
                      ? "text-[#ff5b2d] font-black" 
                      : "text-white hover:text-orange-500"
                  }`}
                >
                  {active && (
                    <span className="text-[#ff5b2d] text-base md:text-lg font-black italic">/</span>
                  )}
                  <span>{item.name}</span>
                  {active && (
                    <span className="text-[#ff5b2d] text-base md:text-lg font-black italic">/</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Icons */}
        <div className="flex items-center gap-5 text-white text-xl">
          <FiSearch className="cursor-pointer hover:text-orange-500 transition-colors" />
          <FaUser className="cursor-pointer hover:text-orange-500 transition-colors text-lg" />
          <FiHeart className="cursor-pointer hover:text-orange-500 transition-colors" />
          <FiShoppingCart className="cursor-pointer hover:text-orange-500 transition-colors" />
        </div>

      </div>
    </nav>
  );
}