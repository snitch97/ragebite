import Image from "next/image";

type TestimonialCardProps = {
  logo: string;
  quote: string;
  authorName: string;
  authorRole: string;
  authorImage: string;
};

export default function AngleCard({
  logo,
  quote,
  authorName,
  authorRole,
  authorImage,
}: TestimonialCardProps) {
  return (
    <div className="relative bg-gradient-to-br from-[#0d0f16] to-[#111826] w-[511px] h-[490px] text-[#E4FAFB] rounded-lg py-12 px-10 shadow-lg overflow-hidden">
      <div className="absolute top-0 right-0 w-8 h-8 bg-black [clip-path:polygon(100%_0,0_0,100%_100%)]" />
      <div className="mb-7">
        <Image src={logo} alt="Company logo" className="object-contain" width={120} height={40} />
      </div>
      <blockquote className="text-[#E4FAFB] text-xl font-mono font-medium leading-[160%] italic mb-16 tracking-[-0.03em]">
        {quote.split("\n").map((line, i) => (
          <span key={i}>
            {i === 0 && "“"}
            {line}
            {i < quote.split("\n").length - 1 && <br />}
            {i === quote.split("\n").length - 1 && "”"}
          </span>
        ))}
      </blockquote>

      <div className="flex items-center gap-4">
        <div className="rounded-full overflow-hidden">
          <Image src={authorImage} alt={authorName} className="object-cover w-full h-full" width={48} height={48} />
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-sm md:text-base">{authorName}</span>
          <span className="text-gray-400 text-xs md:text-sm">{authorRole}</span>
        </div>
      </div>
    </div>
  );
}
