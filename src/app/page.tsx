import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-black text-white scroll-smooth">

      <Navbar />

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center">
        <Hero />
      </section>

      {/* ABOUT */}
      <About />

      {/* SKILLS */}
      <Skills />

      {/* CONTACT */}
      <Contact />

      {/* FOOTER */}
      <footer className="text-center p-6 text-gray-500 border-t border-zinc-800 mt-10">
        Made with ❤️ using Next.js + AI
      </footer>

    </main>
  );
}