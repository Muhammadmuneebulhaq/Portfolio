import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-ink text-bg hover:bg-accent",
  outline: "border border-line text-ink hover:border-accent hover:text-accent",
};

export function buttonClass(variant: keyof typeof variants = "primary", small = false) {
  return `inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 ${
    small ? "px-4 py-2 text-sm" : "px-6 py-3 text-sm sm:text-base"
  } ${variants[variant]}`;
}

export function ButtonLink({
  variant,
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof variants }) {
  return <Link className={`${buttonClass(variant)} ${className}`} {...props} />;
}
