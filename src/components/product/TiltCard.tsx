import type { PointerEvent, ReactNode } from "react";

const MAX = 7; // graus

/** O card se inclina na direção do mouse. No toque e com movimento reduzido, fica parado. */
const TiltCard = ({ children }: { children: ReactNode }) => {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${x * 2 * MAX}deg`);
    e.currentTarget.style.setProperty("--rx", `${-y * 2 * MAX}deg`);
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return (
    <div className="h-full [perspective:900px]" onPointerMove={move} onPointerLeave={leave}>
      <div className="h-full transition-transform duration-200 ease-out motion-safe:[transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]">{children}</div>
    </div>
  );
};

export default TiltCard;
