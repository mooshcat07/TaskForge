import { Aperture, Blocks, CircleDashed, Command, Layers3 } from "lucide-react";

const names = [
  { name: "northstar", icon: Aperture },
  { name: "fieldnotes", icon: Layers3 },
  { name: "arc & oak", icon: CircleDashed },
  { name: "modul", icon: Blocks },
  { name: "kinetic", icon: Command },
];

export function TrustedBy() {
  return (
    <section className="border-y border-slate-100 bg-slate-50/60 px-5 py-10 sm:px-[5%] sm:py-12 lg:px-[15%]">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-sm font-medium tracking-[-0.01em] text-slate-600 sm:text-[15px]">
          Everything your team needs to move forward.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-16">
          {names.map(({ name, icon: Icon }) => (
            <div key={name} className="flex items-center gap-2 text-slate-400">
              <Icon className="size-[18px]" strokeWidth={2.2} />
              <span className="text-[15px] font-semibold tracking-[-0.055em] sm:text-[17px]">{name}</span>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-[10px] text-slate-400">
          Fictional brand marks shown for illustrative purposes.
        </p>
      </div>
    </section>
  );
}
