type Props = {
  variant: "launch" | "grow" | "scale";
};

export default function StageMockup({ variant }: Props) {
  const config = {
    launch: { accent: "var(--color-mint)", pale: "#ecece7", name: "Field" },
    grow: { accent: "#6d43f0", pale: "#c9baf7", name: "Shape" },
    scale: { accent: "#fad531", pale: "#e9dc9c", name: "Form" },
  }[variant];

  return (
    <div
      className="stage-mockup relative w-[78%] max-w-[390px] rotate-[-6deg]"
      aria-hidden="true"
    >
      <div
        className="overflow-hidden rounded-[24px] border-[5px] border-[#242424] bg-paper-2 shadow-[0_28px_70px_rgba(0,0,0,0.55)]"
        style={{ color: "#171717" }}
      >
        <div className="flex h-12 items-center justify-between px-4">
          <span className="text-sm font-semibold">{config.name}</span>
          <div className="flex gap-3 text-[8px] font-medium">
            <span>Shop</span>
            <span>About</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#ccc]">0</span>
          </div>
        </div>
        <div
          className="relative flex min-h-[220px] items-end overflow-hidden p-5 md:min-h-[280px]"
          style={{ backgroundColor: config.pale }}
        >
          <svg viewBox="0 0 300 260" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
            <circle cx="238" cy="58" r="92" fill={config.accent} opacity="0.55" />
            <path d="M42 220c32-76 90-136 157-180" stroke="#202020" strokeWidth="2" opacity="0.18" />
            <rect x="82" y="72" width="136" height="148" rx="68" fill="#f4f4f4" />
            <rect x="106" y="94" width="88" height="126" rx="44" fill="#252525" />
            <ellipse cx="150" cy="220" rx="72" ry="10" fill="#1c1c1c" opacity="0.14" />
          </svg>
          <div className="relative z-10">
            <p className="text-[9px] font-medium uppercase tracking-[0.16em]">New edition</p>
            <p className="mt-2 max-w-[150px] text-2xl font-medium leading-[1.02] tracking-tight md:text-3xl">
              Everyday essentials
            </p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 p-3">
          {[0, 1, 2].map((item) => (
            <div key={item}>
              <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-[#e7e7e2]">
                <div
                  className="h-[68%] w-[42%] rounded-t-full"
                  style={{ backgroundColor: item === 1 ? config.accent : "#3a3a3a" }}
                />
              </div>
              <div className="mt-2 h-1.5 w-[70%] rounded-full bg-[#d2d2d2]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
