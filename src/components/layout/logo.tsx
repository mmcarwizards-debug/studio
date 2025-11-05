'use client';

import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center", className)}>
      <span className="font-headline text-xl font-bold text-primary">
        MM CAR WIZARDS
      </span>
    </Link>
  );
}
