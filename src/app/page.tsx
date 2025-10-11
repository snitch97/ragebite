import Header from "./components/Header";
import Hero from "./components/Hero";
import BrandSection from "./components/BrandSection";
import CaseStudies from "./components/CaseStudies";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main className="bg-black min-h-screen font-sans">
      <div className="max-w-[1728px] mx-auto">
        <Header />
        <Hero />
        <BrandSection />
        <CaseStudies />
        <Footer />
      </div>
    </main>
  );
}
