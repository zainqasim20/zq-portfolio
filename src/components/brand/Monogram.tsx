/** ZQ mark (Zain, 2026-12-26): the Z linked through a lime Q ring. The white parts follow the text colour. `size` is the height in px. */
export const ZQ_BOX = { x: 74, y: 141, w: 386, h: 242 };
export const ZQ_LETTERS =
  "M83 152H260.551A126 126 0 0 0 196.176 268.665L159 323H367.379A150.585 150.585 0 0 1 264.098 364H74L191 193H83ZM419.189 342.189L460 383H402.017L388.216 369.198A126 126 0 0 0 419.189 342.189Z";
export const ZQ_RING =
  "M214.739 318A121 121 0 1 1 265.49 368.994A155.585 155.585 0 0 0 383.284 313.423A80 80 0 1 0 264.869 318Z";

export default function Monogram({ size = 28, className = "", title = "Zain Qasim" }: { size?: number; className?: string; title?: string }) {
  return (
    <svg
      height={size}
      width={(size * ZQ_BOX.w) / ZQ_BOX.h}
      viewBox={`${ZQ_BOX.x} ${ZQ_BOX.y} ${ZQ_BOX.w} ${ZQ_BOX.h}`}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      className={className}
    >
      <path d={ZQ_LETTERS} fill="currentColor" />
      <path d={ZQ_RING} fill="#C8FF3D" />
    </svg>
  );
}
