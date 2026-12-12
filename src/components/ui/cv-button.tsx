"use client";

import { Download } from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { buttonClass } from "./button";

const available = process.env.NEXT_PUBLIC_CV_AVAILABLE === "1";

export function CvButton({
  variant = "outline",
  small = false,
  onClick,
}: {
  variant?: "primary" | "outline";
  small?: boolean;
  onClick?: () => void;
}) {
  const content = (
    <>
      Download CV <Download aria-hidden className="size-4" />
    </>
  );
  return available ? (
    <a href={profile.cvPath} download className={buttonClass(variant, small)} onClick={onClick}>
      {content}
    </a>
  ) : (
    // Until the PDF is added, the button leads to a note on how to request it.
    <Link href="/contact#cv" className={buttonClass(variant, small)} onClick={onClick}>
      {content}
    </Link>
  );
}
