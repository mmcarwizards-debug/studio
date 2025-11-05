import Link from "next/link";
import { Facebook, Instagram, Youtube, MapPin, Phone } from "lucide-react";
import { Logo } from "./logo";
import { CONTACT_INFO, NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants";
import { Button } from "../ui/button";

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Vijayawada's #1 destination for premium car and bike detailing.
            </p>
            <div className="flex gap-4 mt-2">
              <Link href={SOCIAL_LINKS.instagram} target="_blank" aria-label="Instagram">
                <Button variant="outline" size="icon" className="text-muted-foreground hover:text-primary hover:border-primary">
                  <Instagram className="h-5 w-5" />
                </Button>
              </Link>
              <Link href={SOCIAL_LINKS.youtube} target="_blank" aria-label="YouTube">
                <Button variant="outline" size="icon" className="text-muted-foreground hover:text-primary hover:border-primary">
                  <Youtube className="h-5 w-5" />
                </Button>
              </Link>
              <Link href={SOCIAL_LINKS.facebook} target="_blank" aria-label="Facebook">
                <Button variant="outline" size="icon" className="text-muted-foreground hover:text-primary hover:border-primary">
                  <Facebook className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
          <div>
            <h3 className="font-headline text-lg font-bold">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg font-bold">Contact Us</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mr-3 mt-1 shrink-0 text-primary" />
                <a href={CONTACT_INFO.mapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-primary">{CONTACT_INFO.address}</a>
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <Phone className="w-4 h-4 mr-3 mt-1 shrink-0 text-primary" />
                <div>
                  <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-primary">{CONTACT_INFO.phone}</a>
                  <span className="text-xs block">(Phone / WhatsApp)</span>
                </div>
              </li>
            </ul>
          </div>
          <div>
             <h3 className="font-headline text-lg font-bold">Working Hours</h3>
             <p className="mt-4 text-sm text-muted-foreground">{CONTACT_INFO.workingHours}</p>
          </div>
        </div>
      </div>
      <div className="bg-background">
        <div className="container py-4 flex flex-col sm:flex-row justify-between items-center text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} MM CAR WIZARDS – All Rights Reserved</p>
            <p className="mt-2 sm:mt-0">Designed in Premium Black & Gold Theme</p>
        </div>
      </div>
    </footer>
  );
}
