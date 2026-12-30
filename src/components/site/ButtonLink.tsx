import { ArrowUpRight } from "lucide-react";
import * as motion from "motion/react-m";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

type ButtonTone = "light" | "dark" | "outline-light" | "outline-dark";

const toneClasses: Record<ButtonTone, string> = {
  light: "bg-white text-ink hover:bg-white/90",
  dark: "bg-ink text-white hover:bg-ink-soft",
  "outline-light": "border border-white/40 text-white hover:bg-white hover:text-ink",
  "outline-dark": "border border-ink/25 text-ink hover:bg-ink hover:text-white",
};

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  tone?: ButtonTone;
  className?: string;
  external?: boolean;
  icon?: ReactNode;
}

/** Uppercase pill-less CTA with a sliding arrow, modelled on the Altnest buttons. */
export function ButtonLink({
  to,
  children,
  tone = "dark",
  className,
  external,
  icon,
}: ButtonLinkProps) {
  const magnetic = useMagnetic<HTMLAnchorElement>();
  const classes = cn(
    "group/btn inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-[4px] px-6 text-[0.8rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300",
    toneClasses[tone],
    className,
  );
  const content = (
    <>
      <span>{children}</span>
      <span className="relative block size-4 overflow-hidden">
        <span className="absolute inset-0 transition-transform duration-500 ease-out group-hover/btn:translate-x-full group-hover/btn:-translate-y-full">
          {icon ?? <ArrowUpRight className="size-4" />}
        </span>
        <span className="absolute inset-0 -translate-x-full translate-y-full transition-transform duration-500 ease-out group-hover/btn:translate-x-0 group-hover/btn:translate-y-0">
          {icon ?? <ArrowUpRight className="size-4" />}
        </span>
      </span>
    </>
  );

  if (external) {
    return (
      <motion.a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...magnetic}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <MotionLink to={to} className={classes} {...magnetic}>
      {content}
    </MotionLink>
  );
}
