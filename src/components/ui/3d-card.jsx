import { createContext, useContext, useState, createElement } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const MouseEnterContext = createContext([false, () => {}]);

export function CardContainer({ children, className, containerClassName }) {
  const [isMouseEntered, setIsMouseEntered] = useState(false);
  const reduced = useReducedMotion();

  return (
    <MouseEnterContext.Provider value={[isMouseEntered, setIsMouseEntered]}>
      <div
        className={cn("flex items-center justify-center", containerClassName)}
        style={{ perspective: "1000px" }}
      >
        <div
          onMouseEnter={() => setIsMouseEntered(!reduced)}
          onMouseLeave={() => setIsMouseEntered(false)}
          className={cn("relative transition-transform duration-150 ease-out", className)}
          style={{ transformStyle: "preserve-3d", transform: "var(--tilt, none)" }}
        >
          {children}
        </div>
      </div>
    </MouseEnterContext.Provider>
  );
}

export function CardBody({ children, className, style, ...rest }) {
  return (
    <div
      className={cn("h-96 w-96 [transform-style:preserve-3d] [&>*]:[transform-style:preserve-3d]", className)}
      style={style}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardItem({ as: Tag = "div", children, className, translateX = 0, translateY = 0, translateZ = 0, rotateX = 0, rotateY = 0, rotateZ = 0, style, ...rest }) {
  const [isMouseEntered] = useContext(MouseEnterContext);

  const transform = isMouseEntered
    ? `translateX(${translateX}px) translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`
    : "translateX(0px) translateY(0px) translateZ(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)";

  return createElement(Tag, {
    className: cn("w-fit transition-transform duration-200 ease-linear", className),
    style: { transform, ...style },
    ...rest,
  }, children);
}
