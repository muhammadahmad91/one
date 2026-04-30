export default function Contact() {
  return (
    <section id="contact" className="p-10 text-center bg-gradient-to-b from-black via-zinc-950 to-black">

      {/* TITLE */}
      <h2 className="text-4xl font-bold mb-6 neon text-cyan-400">
        Contact Me
      </h2>

      {/* FORM CARD */}
      <div className="glass p-6 max-w-md mx-auto space-y-4 rounded-2xl border border-cyan-500/20 shadow-lg shadow-cyan-500/10">

        <input
          className="w-full p-3 rounded-xl bg-zinc-900 text-white border border-cyan-500/30 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
          placeholder="Your Name"
        />

        <input
          className="w-full p-3 rounded-xl bg-zinc-900 text-white border border-purple-500/30 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
          placeholder="Your Email"
        />

        <textarea
          className="w-full p-3 rounded-xl bg-zinc-900 text-white border border-pink-500/30 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
          placeholder="Your Message"
        />

        <button className="w-full py-3 rounded-xl font-bold text-black bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 hover:scale-105 transition shadow-lg shadow-purple-500/30">
          Send Message 🚀
        </button>

      </div>
    </section>
  );
}