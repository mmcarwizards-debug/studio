'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { NAV_LINKS, CONTACT_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggleButton } from "../theme-toggle-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"


export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <Logo />

        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            link.children ? (
              <DropdownMenu key={link.label}>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className={cn(
                    "text-sm font-medium transition-colors hover:text-primary px-0",
                    pathname.startsWith(link.href) ? "text-primary" : "text-foreground/60"
                  )}>
                    {link.label}
                    <ChevronDown className="relative top-[1px] ml-1 h-4 w-4 transition duration-200" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {link.children.map((child) => (
                    <DropdownMenuItem key={child.href} asChild>
                      <Link href={child.href}>{child.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname === link.href ? "text-primary" : "text-foreground/60"
                )}
              >
                {link.label}
              </Link>
            )
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggleButton />
          <Button asChild className="hidden sm:inline-flex">
            <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank">Book Your Slot Now</Link>
          </Button>

          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between">
                  <Logo />
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <X className="h-6 w-6" />
                      <span className="sr-only">Close menu</span>
                    </Button>
                  </SheetTrigger>
                </div>
                <div className="mt-8 flex flex-col gap-2">
                  {NAV_LINKS.map((link) => (
                    link.children ? (
                       <Accordion type="single" collapsible className="w-full" key={link.label}>
                        <AccordionItem value="services" className="border-b-0">
                          <AccordionTrigger className={cn("text-lg font-medium transition-colors hover:text-primary hover:no-underline",
                            pathname.startsWith(link.href) ? "text-primary" : "text-foreground/80"
                          )}>
                              {link.label}
                          </AccordionTrigger>
                          <AccordionContent className="pl-4">
                            <nav className="flex flex-col gap-4 mt-2">
                            {link.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={cn(
                                  "text-base font-medium transition-colors hover:text-primary",
                                  pathname === child.href ? "text-primary" : "text-foreground/70"
                                )}
                              >
                                {child.label}
                              </Link>
                            ))}
                            </nav>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "text-lg font-medium transition-colors hover:text-primary py-2",
                        pathname === link.href ? "text-primary" : "text-foreground/80"
                      )}
                    >
                      {link.label}
                    </Link>
                    )
                  ))}
                </div>
                <div className="mt-auto">
                    <Button asChild className="w-full">
                        <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" onClick={() => setIsMobileMenuOpen(false)}>Book Your Slot Now</Link>
                    </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
