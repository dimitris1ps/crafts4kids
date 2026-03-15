"use client";

import { motion } from "framer-motion";
import { buttonPress, buttonTransition } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  color?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  fullWidth?: boolean;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  color,
  href,
  onClick,
  className,
  ariaLabel,
  fullWidth = false,
}: ButtonProps) {
  const sizeClasses = {
    sm: "h-9 px-4 text-sm rounded-[var(--radius-sm)]",
    md: "h-11 px-5 text-sm rounded-[var(--radius-md)]",
    lg: "h-14 px-6 text-base rounded-[var(--radius-md)]",
  };

  const variantClasses = {
    primary: "bg-coral-dark text-white font-bold shadow-[var(--shadow-2)] hover:opacity-90",
    secondary:
      "border-2 border-current bg-transparent font-semibold hover:bg-soft-gray",
    ghost: "bg-transparent font-semibold hover:bg-soft-gray",
  };

  const combinedClasses = cn(
    "inline-flex items-center justify-center gap-2 transition-colors",
    sizeClasses[size],
    variantClasses[variant],
    fullWidth && "w-full",
    className
  );

  const style = color && variant === "primary" ? { backgroundColor: color } : undefined;

  const motionProps = {
    variants: buttonPress,
    initial: "rest",
    whileTap: "pressed",
    whileHover: "hover",
    transition: buttonTransition,
  };

  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedClasses}
        style={style}
        aria-label={ariaLabel}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={combinedClasses}
      style={style}
      aria-label={ariaLabel}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
