export default function ShoppingOrdersWidget() {
  return (
    <div className="relative h-[150px] w-[210px]">
      <div className="absolute left-0 top-0 flex h-16 w-16 items-center justify-center rounded-full bg-paper text-ink shadow-[0_12px_36px_rgba(0,0,0,0.35)]">
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M6 8h12l-1 11H7L6 8Z" />
          <path d="M9 9V6a3 3 0 0 1 6 0v3" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 w-[166px] rounded-2xl border border-line bg-surface p-3 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs text-mist">New orders</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber text-ink">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M14.8 6.2c2.4-2.4 5.2-2.2 5.2-2.2s.2 2.8-2.2 5.2l-5.4 5.4-3.2-3.2 5.6-5.2Z" />
              <path d="m9.2 11.4-4.2.8-.8 4.2 3.6 3.6 4.2-.8.8-4.2" />
            </svg>
          </span>
        </div>
        {[48, 70, 58].map((height, index) => (
          <span
            key={height}
            className={`inline-block w-8 rounded-t-md ${index === 1 ? "bg-violet" : "bg-[#3a3a3a]"}`}
            style={{ height: `${height * 0.36}px`, marginRight: index === 2 ? 0 : 8 }}
          />
        ))}
      </div>
    </div>
  );
}
