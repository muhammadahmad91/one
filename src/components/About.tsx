export default function About() {
  return (
    <section
      id="about"
      className="p-10 text-center bg-gradient-to-b from-black via-zinc-950 to-black"
    >
      {/* TITLE */}
      <h2 className="text-4xl font-bold mb-6 neon text-cyan-400">
        About Me
      </h2>

      {/* CARD */}
      <div className="glass p-6 max-w-2xl mx-auto text-gray-300 rounded-2xl border border-cyan-500/20 shadow-lg shadow-cyan-500/10 leading-relaxed">

        <p>
          I am a passionate <span className="text-cyan-400">Frontend Developer</span>
          who loves building modern UI, AI-powered applications, and SaaS products.
        </p>

        <p className="mt-4">
          I focus on clean design, smooth animations, and scalable web architecture
          using <span className="text-purple-400">Next.js</span>, 
          <span className="text-pink-400"> React</span> and 
          <span className="text-cyan-400"> Tailwind CSS</span>.
        </p>

      </div>
    </section>
  );
}