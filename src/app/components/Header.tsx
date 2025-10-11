"use client";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="w-full flex justify-between items-center relative">
      <div className="flex items-center pl-[50px] pt-[21px] gap-3">
        <div className="w-1 h-[76px] bg-[#b6ff2f]"></div>
        <div className="flex flex-col gap-[9px] leading-tight">
          <Image src="/images/logo_white.png" alt="Ragebite Logo" width={200} height={18} />
          <span className="text-xs font-bold font-mono text-[#454F5C] w-[183px] tracking-[0.02em]">
            {'//'} WE BUILD NEXT-GEN DIGITAL PRODUCTS <br /> EST. 2017
          </span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <nav className="hidden md:flex items-center gap-10 text-base font-bold tracking-wider">
          <Link href="#" className="text-gray-400 font-mono hover:text-white transition">
            OUR WORK
          </Link>
          <Link href="#" className="text-gray-400 font-mono hover:text-white transition">
            SOLUTIONS
          </Link>
          <Link href="#" className="text-gray-400 font-mono hover:text-white transition">
            COMPANY
          </Link>
          <Link href="#">
            <Image src="/images/menu_icon.png" alt="Menu" width={27} height={13} />
          </Link>
        </nav>
        <div className="bg-[url('/images/subtract.png')] bg-cover bg-center w-[203px] h-[100px] flex items-center justify-center cursor-pointer">
          <div className="text-sm font-bold font-mono text-black flex items-center gap-2 tracking-[14%]">
            LET&apos;S WORK <Image src="/images/vector.png" alt="vector" width={16} height={16} />
          </div>
        </div>
      </div>
    </header>
  );
}
