import { Zap } from "lucide-react";

export default function KeyFeaturesWidget() {
  return (
    <div className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-3 text-sm font-medium shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
      <Zap size={16} className="text-amber" fill="currentColor" aria-hidden="true" />
      Key features
    </div>
  );
}
