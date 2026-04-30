export default function Skills() {
  return (
    <section id="skills" className="p-10 text-center bg-gradient-to-b from-black via-zinc-950 to-black">

      {/* TITLE */}
      <h2 className="text-4xl font-bold mb-8 neon text-cyan-400">
        Skills
      </h2>

      {/* SKILLS CARD */}
      <div className="max-w-xl mx-auto space-y-5 glass p-6 rounded-2xl border border-cyan-500/20 shadow-lg shadow-cyan-500/10">

        <Skill name="Next.js" level={90} color="cyan" />
        <Skill name="React" level={85} color="purple" />
        <Skill name="Tailwind CSS" level={95} color="pink" />
        <Skill name="AI APIs" level={80} color="cyan" />

      </div>

    </section>
  );
}

/* ================= SKILL COMPONENT ================= */

function Skill({ name, level, color }: any) {
  return (
    <div className="text-left">

      {/* LABEL */}
      <div className="flex justify-between mb-1">
        <p className="text-white">{name}</p>
        <p className="text-gray-400">{level}%</p>
      </div>

      {/* BACK BAR */}
      <div className="w-full bg-zinc-800 h-3 rounded-full overflow-hidden">

        {/* FILL BAR */}
        <div
          className={`
            h-3 rounded-full transition-all duration-700
            ${color === "cyan" && "bg-cyan-400 shadow-cyan-400/50 shadow-md"}
            ${color === "purple" && "bg-purple-500 shadow-purple-500/50 shadow-md"}
            ${color === "pink" && "bg-pink-500 shadow-pink-500/50 shadow-md"}
          `}
          style={{ width: `${level}%` }}
        />
      </div>

    </div>
  );
}