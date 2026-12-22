import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  cursor?: string;
  external?: boolean;
  download?: string | boolean;
};

/** Button / link that is pulled towards the pointer. */
export default function Magnetic({ children, className = "", href, onClick, cursor, external, download }: Props) {
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 16, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 260, damping: 16, mass: 0.3 });

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const shared = {
    className,
    style: { x: sx, y: sy },
    onPointerMove: move,
    onPointerLeave: reset,
    "data-cursor": cursor,
  };

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download !== undefined ? { download } : {})}
        onClick={onClick}
        {...shared}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button ref={ref as React.RefObject<HTMLButtonElement>} type="button" onClick={onClick} {...shared}>
      {children}
    </motion.button>
  );
}
