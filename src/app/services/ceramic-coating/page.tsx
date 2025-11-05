import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CONTACT_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ceramic Coating',
  description: 'Get a long-lasting, deep gloss finish with our professional ceramic coating services in Vijayawada.',
};

const ceramicImage = PlaceHolderImages.find(p => p.id === "service-ceramic")!;

export default function CeramicCoatingPage() {
  return (
    <div className="container py-16 lg:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Ceramic Coating</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Unlock an unmatched level of gloss, protection, and durability.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
         <div className="prose prose-invert lg:prose-xl max-w-none">
           <h2 className="font-headline text-2xl font-bold text-primary">Brilliant Shine, Lasting Protection</h2>
           <p>
            Ceramic coating is a liquid polymer that chemically bonds with your vehicle’s factory paint, creating a layer of protection that is more durable than traditional wax. It enhances gloss and provides superior resistance to chemicals, UV rays, and water spots.
          </p>
          <ul className="space-y-2">
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Extreme Gloss and Shine</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Hydrophobic Properties</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> UV & Chemical Resistance</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Easier to Clean and Maintain</li>
          </ul>
           <Button asChild size="lg" className="mt-6">
            <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi, I'm interested in Ceramic Coating.`} target="_blank">Book Your Session</Link>
          </Button>
        </div>
        <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
           <Image
            src={ceramicImage.imageUrl}
            alt={ceramicImage.description}
            data-ai-hint={ceramicImage.imageHint}
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
