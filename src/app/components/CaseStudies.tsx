import Image from "next/image";
import AngleCard from "./AngleCard";

const quote1 = `We were OPTImistic that Ragebite would be an actual partner, not just a vendor after our first meeting with them and we were 100% right.
They feel like they are part of our team and are not only great partners, but also great friends.
Highly recommend working with their team!`;

const CaseStudies = () => {
  return (
    <div className="flex flex-col px-[164px]">
      <div className="flex flex-col gap-10 mb-[104px]">
        <div className="text-4xl text-white tracking-[-0.01em] leading-[135%]">
          Sparkadia | Web3-powered Gaming & Community Platform
        </div>
        <div className="flex justify-between items-center">
          <div className="relative rounded-lg overflow-hidden w-[870px] h-[490px] flex-shrink-0">
            <Image
              src="/images/casestudy1.png"
              alt="Case Study 1"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute bottom-0 left-0 w-full text-white text-[22px] px-[35px] py-3">
              Read full case study
            </div>
          </div>
          <div className="max-w-xl">
            <AngleCard
              logo="/images/optigames.png"
              quote={quote1}
              authorName="Chandler Thomlison"
              authorRole="Co-founder & CEO – Ambitious Games Inc."
              authorImage="/images/person1.png"
            />
          </div>
        </div>
      </div>

      <div className="border-t-[1px] border-t-gray-800 mb-[46px]" />

      <div className="flex flex-col gap-10">
        <div className="text-4xl text-white tracking-[-0.01em] leading-[135%]">
          SaaS Platform Built for Agencies, Brands & Influencers
        </div>
        <div className="flex justify-between items-center">
          <div className="w-[511px] h-[490px] rounded-l-[10px] bg-gradient-to-br from-[#0d0f16] to-[#111826] pl-[35px] py-12 pr-9 ">
            <div className="mb-8">
              <Image
                src="/images/creatorbyte.png"
                alt="Creatorbyte"
                className="object-contain"
                width={150}
                height={40}
              />
            </div>
            <blockquote className="text-[#E4FAFB] text-xl font-mono font-medium -tracking-[0.02em] italic mb-12">
              Ragebite successfully developed the app and fixed bugs quickly.
              Their resources were competent and responsive, managing the
              project well. The team was highly communicative and asked many
              questions to clarify requirements. Their members produced and
              delivered exceptionally readable and clean code
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="rounded-full overflow-hidden">
                <Image
                  src="/images/person2.png"
                  alt="Person 2"
                  className="object-cover"
                  width={48}
                  height={48}
                />
              </div>
              <div className="flex flex-col">
                <span className="font-medium text-xl leading-[146%] text-[#E4FAFB]">
                  Lorenzo Andre
                </span>
                <span className="text-gray-400 text-xs md:text-sm">
                  Co-founder & CEO - Kaizen Inc
                </span>
              </div>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden w-[870px] h-[490px] flex-shrink-0">
            <Image
              src="/images/casestudy2.png"
              alt="Case Study 2"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
        <div className="flex items-start gap-2 justify-end mb-16">
          <div className="mt-1.5">
            <Image src="/images/vect1.png" alt="Vector 1" width={64} height={43} />
          </div>
          <div className="flex flex-col gap-2">
            <div className="text-lg font-mone font-bold italic text-[#B4C8D2] leading-[151%] uppercase">
              Dive into more stories to see how we turn ideas <br /> into powerful digital products.
            </div>
            <div className="text-sm font-semibold text-[#99FF00] tracking-wide flex items-center gap-2 uppercase">
            See All Studies <Image src="/images/vector1.png" alt="vector" width={16} height={16} />
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudies;
