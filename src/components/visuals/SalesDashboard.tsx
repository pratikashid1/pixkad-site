"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";

const recentOrders = [
  { number: "#PX-10482", customer: "Maya Chen", total: "$184.00", status: "Paid" },
  { number: "#PX-10481", customer: "Theo James", total: "$96.50", status: "Paid" },
  { number: "#PX-10480", customer: "Ava Patel", total: "$231.20", status: "Paid" },
];

export default function SalesDashboard() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const counter = ref.current?.querySelectorAll<HTMLElement>("[data-counter]");
        counter?.forEach((element) => {
          const end = Number(element.dataset.end);
          const prefix = element.dataset.prefix || "";
          const suffix = element.dataset.suffix || "";
          const decimals = Number(element.dataset.decimals || 0);
          const value = { current: 0 };

          gsap.to(value, {
            current: end,
            duration: 1.4,
            ease: "power3.out",
            onUpdate: () => {
              const formatted = value.current.toLocaleString("en-US", {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
              });
              element.textContent = `${prefix}${formatted}${suffix}`;
            },
          });
        });

        const redrawLines = ref.current?.querySelectorAll(".dashboard-redraw");
        if (!redrawLines?.length) return;
        gsap.fromTo(
          redrawLines,
          { strokeDashoffset: 320 },
          {
            strokeDashoffset: 0,
            duration: 1.5,
            repeat: -1,
            repeatDelay: 2.5,
            ease: "power3.out",
          },
        );
      });
    },
    { scope: ref },
  );

  const monthlyPoints = site.dashboard.monthly
    .map((value, index, values) => {
      const x = 8 + index * (284 / (values.length - 1));
      const y = 118 - (value / 50) * 92;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div
      ref={ref}
      id="work"
      className="overflow-hidden rounded-[24px] border border-line bg-[#101010] shadow-[0_30px_100px_rgba(0,0,0,0.55)]"
    >
      <div className="flex h-12 items-center justify-between border-b border-line px-4 md:px-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#373737]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#373737]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#373737]" />
        </div>
        <p className="text-[10px] text-mist md:text-xs">{site.dashboard.label}</p>
        <span className="h-7 w-7 rounded-full border border-line bg-surface-2" />
      </div>

      <div className="p-3 md:p-5">
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
          <div className="rounded-2xl border border-line bg-surface p-3 md:p-4">
            <p className="text-[9px] text-mist md:text-xs">Total sales</p>
            <p
              data-counter
              data-end={String(site.dashboard.totalSales)}
              data-prefix="$"
              data-decimals="0"
              className="mt-2 text-lg font-medium md:text-2xl"
            >
              ${site.dashboard.totalSales.toLocaleString("en-US")}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-3 md:p-4">
            <p className="text-[9px] text-mist md:text-xs">Orders</p>
            <p
              data-counter
              data-end={String(site.dashboard.orders)}
              data-decimals="0"
              className="mt-2 text-lg font-medium md:text-2xl"
            >
              {site.dashboard.orders.toLocaleString("en-US")}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-3 md:p-4">
            <p className="text-[9px] text-mist md:text-xs">Conversion rate</p>
            <p
              data-counter
              data-end={String(site.dashboard.conversionRate)}
              data-suffix="%"
              data-decimals="1"
              className="mt-2 text-lg font-medium md:text-2xl"
            >
              {site.dashboard.conversionRate.toFixed(1)}%
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-3 md:p-4">
            <p className="text-[9px] text-mist md:text-xs">Average order</p>
            <p
              data-counter
              data-end={String(site.dashboard.averageOrder)}
              data-prefix="$"
              data-decimals="0"
              className="mt-2 text-lg font-medium md:text-2xl"
            >
              ${site.dashboard.averageOrder}
            </p>
          </div>
        </div>

        <div className="mt-2 grid grid-cols-1 gap-2 md:mt-3 md:grid-cols-[1.6fr_1fr] md:gap-3">
          <div className="min-h-[170px] rounded-2xl border border-line bg-surface p-3 md:min-h-[220px] md:p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium">Sales</p>
              <p className="text-[9px] text-mist">Last 7 months</p>
            </div>
            <svg viewBox="0 0 300 130" className="mt-3 h-[130px] w-full" fill="none" aria-hidden="true">
              {[38, 66, 94, 122].map((y) => (
                <path key={y} d={`M8 ${y}H292`} stroke="#292929" strokeWidth="1" />
              ))}
              <polygon
                points={`8,118 ${monthlyPoints} 292,118`}
                fill="url(#sales-area)"
                opacity="0.32"
              />
              <defs>
                <linearGradient id="sales-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-mint)" />
                  <stop offset="100%" stopColor="var(--color-mint)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polyline
                className="dashboard-redraw"
                points={monthlyPoints}
                stroke="var(--color-mint)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="320"
              />
            </svg>
          </div>

          <div className="hidden min-h-[220px] rounded-2xl border border-line bg-surface p-4 md:block">
            <p className="text-xs font-medium">Weekly orders</p>
            <div className="mt-5 flex h-[150px] items-end justify-between gap-2">
              {site.dashboard.weeklyOrders.map((value, index) => (
                <div key={index} className="flex flex-1 justify-center">
                  <div
                    className={`w-full max-w-5 rounded-t-md ${index === 5 ? "bg-mint" : "bg-violet"}`}
                    style={{ height: `${Math.max(20, value * 1.55)}px` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-2 hidden rounded-2xl border border-line bg-surface md:block">
          {recentOrders.map((order, index) => (
            <div
              key={order.number}
              className={`grid grid-cols-[1fr_1.3fr_0.7fr_0.5fr] items-center px-4 py-3 text-xs ${
                index !== recentOrders.length - 1 ? "border-b border-line" : ""
              }`}
            >
              <span className="font-medium">{order.number}</span>
              <span className="text-mist">{order.customer}</span>
              <span>{order.total}</span>
              <span className="justify-self-end rounded-full bg-brand/20 px-2 py-1 text-mint">{order.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
