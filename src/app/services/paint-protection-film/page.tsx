import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CONTACT_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Paint Protection Film (PPF)',
  description: 'Ultimate defense for your vehicle\'s paint with our premium PPF services in Vijayawada.',
};

const ppfImage = PlaceHolderImages.find(p => p.id === "service-ppf")!;

export default function PpfPage() {
  return (
    <div className="container py-16 lg:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Paint Protection Film (PPF)</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          The ultimate shield for your vehicle's paintwork.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
           <Image
            src={ppfImage.imageUrl}
            alt={ppfImage.description}
            data-ai-hint={ppfImage.imageHint}
            fill
            className="object-cover"
          />
        </div>
        <div className="prose prose-invert lg:prose-xl max-w-none">
           <h2 className="font-headline text-2xl font-bold text-primary">Why PPF?</h2>
           <p>
            Paint Protection Film is a transparent, durable film applied to your vehicle's surfaces to protect it from scratches, rock chips, bird droppings, and environmental contaminants. It's self-healing and preserves your car's factory finish.
          </p>
          <ul className="space-y-2">
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Self-Healing Properties</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> 5-Year Warranty</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Hydrophobic & Stain Resistant</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Crystal Clear Finish</li>
          </ul>
           <Button asChild size="lg" className="mt-6">
            <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi, I'm interested in the PPF service.`} target="_blank">Get a Quote</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
