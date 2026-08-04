import Navbar from "@/components/site/navbar";
import Hero from "@/components/site/Hero";
import Projects from "@/components/site/Projects";
import Footer from "@/components/site/footer";
import Contact from "@/components/site/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
