import "./OrdersToday.css";

const barHeights = [35, 36, 72, 60, 27, 42, 61];

export default function OrdersToday() {
  return (
    <div className="ordersToday" role="img" aria-label="Orders today: 346+">
      <div className="ordersToday__rule" aria-hidden="true" />
      <div className="ordersToday__bubbleGroup" aria-hidden="true">
        <span className="ordersToday__bubble">346+</span>
        <span className="ordersToday__dot" />
      </div>
      <div className="ordersToday__rocket" aria-hidden="true">
        🚀
      </div>
      <div className="ordersToday__barsWindow" aria-hidden="true">
        <div className="ordersToday__barsTrack">
          {Array.from({ length: 4 }, (_, setIndex) =>
            barHeights.map((height, index) => (
              <span
                key={`${setIndex}-${index}`}
                className={`ordersToday__bar${index === 0 ? " ordersToday__bar--coral" : ""}`}
                style={{ height: `${height}px` }}
              />
            )),
          )}
        </div>
      </div>
    </div>
  );
}
