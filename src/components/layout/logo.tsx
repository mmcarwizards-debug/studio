'use client';

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center", className)}>
      <Image 
        src="/logo.png" 
        alt="MM CAR WIZARDS Logo" 
        width={180} 
        height={100}
        className="w-40 h-auto"
        priority
      />
    </Link>
  );
}
