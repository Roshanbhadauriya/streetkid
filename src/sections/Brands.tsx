import { Circle, Hourglass, CircleDashed, ToggleLeft } from "lucide-react";

export default function Brands() {
  return (
    <section className="bg-[#0a0a0a] text-white px-6 md:px-12 py-12 md:py-20 rounded-b-[2.5rem] md:rounded-b-[4rem] relative z-10 w-full overflow-hidden shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="w-full md:w-auto text-left">
          <p className="text-sm font-medium opacity-80 leading-relaxed">
            Trusted by Creators I&apos;ve
            <br />
            Helped Grow
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-8 gap-y-6 md:gap-x-16 opacity-80 flex-1">
          <div className="flex items-center gap-3 font-display font-medium text-lg md:text-xl">
            <Circle size={26} strokeWidth={2.5} /> Supa Blox
          </div>
          <div className="flex items-center gap-3 font-display font-medium text-lg md:text-xl">
            <Hourglass size={26} fill="white" /> Hype Blox
          </div>
          <div className="flex items-center gap-3 font-display font-medium text-lg md:text-xl">
            <CircleDashed size={26} strokeWidth={2.5} /> Frame Blox
          </div>
          <div className="flex items-center gap-3 font-display font-medium text-lg md:text-xl">
            <ToggleLeft size={26} fill="white" /> Ultra Blox
          </div>
        </div>
      </div>
    </section>
  );
}
