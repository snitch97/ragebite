import Image from "next/image";
import { AngleButton } from "./AngleButton";

export default function Hero() {
  return (
    <section className="flex flex-col items-start py-24 px-[164px] gap-6 max-md:px-[20px] max-md:py-16">
      <h1 className="font-sans font-black text-[#E4FAFB] text-[52px] max-md:text-[32px] leading-[104%] -tracking-[4%] uppercase">
        DIGITAL PRODUCT DEVELOPMENT<br />
        COMPANY FUELLED BY GAMING DNA
      </h1>
      <div className="w-full">
        <Image 
          src="/images/hero_body.png" 
          alt="body" 
          width={800} 
          height={400}
          priority
          className="object-contain w-full h-auto"
        />
      </div>
      <p className="font-mono font-bold text-gray-400 text-[22px] max-md:text-[18px] leading-[129%] mt-4 uppercase italic [leading-trim:both] [text-edge:cap]">
        We build next-generation digital products with bold design and modern technology <br />
        shaped by deep domain expertise and crafted for the people of tomorrow.
      </p>
      <div className="flex gap-8 mt-4 max-md:flex-col max-md:gap-4">
        <AngleButton label="work with us" bgColor="#99FF00" />
        <Image src="/images/button.png" alt="button" width={202} height={46} />
      </div>
    </section>
  );
}
