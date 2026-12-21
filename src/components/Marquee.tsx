import BrandIcon from "./BrandIcon";
import { MARQUEE } from "../data";

export default function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-label="Tech stack">
      <div className="marquee-track">
        {items.map((s, i) => (
          <span className="marquee-item" key={`${s.name}-${i}`} aria-hidden={i >= MARQUEE.length}>
            <BrandIcon icon={s.icon} size={22} />
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}
