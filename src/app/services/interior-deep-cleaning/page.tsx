import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CONTACT_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Interior Deep Cleaning',
  description: 'Revitalize your car\'s cabin with our meticulous interior deep cleaning service.',
};

const interiorImage = PlaceHolderImages.find(p => p.id === "service-interior")!;

export default function InteriorCleaningPage() {
  return (
    <div className="container py-16 lg:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Interior Deep Cleaning</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Restore the new-car feel and freshness of your vehicle's interior.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
           <Image
            src={interiorImage.imageUrl}
            alt={interiorImage.description}
            data-ai-hint={interiorImage.imageHint}
            fill
            className="object-cover"
          />
        </div>
        <div className="prose prose-invert lg:prose-xl max-w-none">
           <h2 className="font-headline text-2xl font-bold text-primary">A Cabin You'll Love</h2>
           <p>
           Our interior deep cleaning service is a comprehensive process that removes dirt, dust, stains, and allergens from every nook and cranny. We treat all surfaces including seats, carpets, dashboard, and door panels.
          </p>
          <ul className="space-y-2">
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Full Vacuuming & Dusting</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Fabric & Leather Treatment</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Dashboard & Console Polishing</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Odor Neutralization</li>
          </ul>
           <Button asChild size="lg" className="mt-6">
            <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi, I'm interested in Interior Deep Cleaning.`} target="_blank">Refresh Your Interior</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
