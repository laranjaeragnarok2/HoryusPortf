"use client";
import { useInView } from "framer-motion";
import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { cn } from "@/lib/utils";

/**
 * Os blocos NUNCA nascem escondidos: o HTML servido já sai visível e a animação
 * de entrada é só uma classe CSS adicionada quando o bloco aparece na tela.
 * Assim, no mobile, nada fica em branco se o JS demorar/falhar, se a hidratação
 * não rodar ou se o IntersectionObserver não disparar.
 */
function useArmedBelowFold(ref: RefObject<HTMLElement | null>) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;
    const el = ref.current;
    if (!el) return;
    // Só animamos o que começa abaixo da dobra: o que já está na tela permanece.
    if (el.getBoundingClientRect().top > window.innerHeight) setArmed(true);
  }, [ref]);

  return armed;
}

function useRevealed(ref: RefObject<HTMLElement | null>, once = true) {
  const inView = useInView(ref, { once, margin: "-10% 0px -10% 0px" });
  const armed = useArmedBelowFold(ref);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (armed && inView) setRevealed(true);
  }, [armed, inView]);

  return revealed;
}

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
  once?: boolean;
};

const revealStyle = (y: number, blur: boolean, delay: number) =>
  ({
    "--reveal-y": `${y}px`,
    "--reveal-blur": blur ? "10px" : "0px",
    "--reveal-delay": `${delay}ms`,
  }) as CSSProperties;

export function Reveal({ children, className, delay = 0, y = 24, blur = true, once = true }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const revealed = useRevealed(ref, once);

  return (
    <div
      ref={ref}
      className={cn(className, revealed && "reveal-in")}
      style={revealStyle(y, blur, delay)}
    >
      {children}
    </div>
  );
}

const StaggerContext = createContext<{ revealed: boolean; delay: number }>({ revealed: false, delay: 0 });

export function Stagger({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const revealed = useRevealed(ref, true);

  return (
    <StaggerContext.Provider value={{ revealed, delay }}>
      <div ref={ref} className={cn(className)}>
        {Children.map(children, (child, index) =>
          isValidElement<{ index?: number }>(child) ? cloneElement(child, { index }) : child
        )}
      </div>
    </StaggerContext.Provider>
  );
}

export function StaggerItem({
  children,
  className,
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  const { revealed, delay } = useContext(StaggerContext);

  return (
    <div
      className={cn(className, revealed && "reveal-in")}
      style={revealStyle(20, true, delay + index * 80)}
    >
      {children}
    </div>
  );
}

