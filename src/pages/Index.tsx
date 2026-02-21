import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TopicsSection from "@/components/TopicsSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        <Hero />
        <TopicsSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
