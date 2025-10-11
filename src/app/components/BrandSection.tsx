import Image from "next/image";

export default function BrandSection() {
  const brands = [
    { name: "brand1", src: "/images/brand1.png" },
    { name: "brand2", src: "/images/brand2.png" },
    { name: "brand3", src: "/images/brand3.png" },
    { name: "brand4", src: "/images/brand4.png" },
    { name: "brand5", src: "/images/brand5.png" },
    { name: "brand6", src: "/images/brand6.png" },
    { name: "brand7", src: "/images/brand7.png" },
    { name: "brand8", src: "/images/brand8.png" },
    { name: "brand9", src: "/images/brand9.png" },
    { name: "brand10", src: "/images/brand10.png" },
    { name: "brand11", src: "/images/brand11.png" },
    { name: "brand12", src: "/images/brand12.png" },
  ];

  return (
    <section className="px-[164px]">
      <div className="border-t-[1px] border-t-gray-800 mb-[46px]" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 justify-items-center items-center mb-[80px]">
        {brands.map((brand) => (
          <div
            key={brand.name}
            className="relative w-[120px] h-[60px] grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
          >
            <Image
              src={brand.src}
              alt={brand.name}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 33vw, 120px"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
