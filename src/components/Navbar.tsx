export default function Navbar() {
  return (
    <div className="flex justify-between p-5 glass sticky top-0 z-50">

      <h1 className="text-cyan-400 font-bold neon">
        ⚡ MyPortfolio
      </h1>

      <div className="flex gap-6 text-gray-300">
        <a href="#home" className="hover:text-cyan-400">Home</a>
        <a href="#about" className="hover:text-cyan-400">About</a>
        <a href="#skills" className="hover:text-cyan-400">Skills</a>
        <a href="#contact" className="hover:text-cyan-400">Contact</a>
      </div>

    </div>
  );
}