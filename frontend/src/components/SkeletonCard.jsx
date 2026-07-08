export function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-[2rem] border border-slate-200/70 bg-white/80 p-4 shadow-sm">
      <div className="h-56 rounded-[1.4rem] bg-slate-200" />
      <div className="mt-5 space-y-3 p-2">
        <div className="h-4 w-24 rounded-full bg-slate-200" />
        <div className="h-6 w-36 rounded-full bg-slate-200" />
        <div className="h-4 w-full rounded-full bg-slate-200" />
        <div className="h-4 w-4/5 rounded-full bg-slate-200" />
      </div>
    </div>
  );
}
