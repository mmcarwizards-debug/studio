'use client';

import Link from "next/link";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)}>
      <Image
        src="/logo.png"
        alt="MM CAR WIZARDS Logo"
        width={40}
        height={40}
        className="h-10 w-auto"
      />
      <span className="font-headline text-xl font-bold text-primary">
        MM CAR WIZARDS
      </span>
    </Link>
  );
}
