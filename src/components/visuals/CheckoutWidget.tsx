export default function CheckoutWidget() {
  return (
    <div className="flex h-36 w-36 items-center justify-center rounded-full bg-blue text-center shadow-[0_18px_50px_rgba(36,103,232,0.25)]">
      <p className="max-w-28 text-xl font-medium leading-[1.05] text-paper">
        +30%
        <span className="mt-1 block text-xs leading-tight">
          faster checkout
        </span>
        <span className="mt-1 block text-[9px] text-paper/70">(sample)</span>
      </p>
    </div>
  );
}
