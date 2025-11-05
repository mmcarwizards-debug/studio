import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CONTACT_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Headlight Restoration & Wash',
  description: 'Improve visibility and aesthetics with our headlight restoration and premium wash packages.',
};

const headlightImage = PlaceHolderImages.find(p => p.id === "gallery-car-1-after")!;

export default function HeadlightWashPage() {
  return (
    <div className="container py-16 lg:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Headlight Restoration & Wash</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Crystal clear headlights and a spotless vehicle finish.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="prose prose-invert lg:prose-xl max-w-none">
           <h2 className="font-headline text-2xl font-bold text-primary">See and Be Seen</h2>
           <p>
            Dull, yellowed headlights not only look bad but also reduce visibility at night. Our multi-step restoration process removes oxidation and restores clarity, improving both safety and appearance. Pair it with one of our wash packages for a complete refresh.
          </p>
          <ul className="space-y-2">
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Removes Oxidation & Haze</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Improves Night-time Visibility</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Protective UV Coating</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Basic to Premium Wash Options</li>
          </ul>
           <Button asChild size="lg" className="mt-6">
            <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi, I'm interested in Headlight Restoration.`} target="_blank">Book a Service</Link>
          </Button>
        </div>
         <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
           <Image
            src={headlightImage.imageUrl}
            alt={headlightImage.description}
            data-ai-hint={headlightImage.imageHint}
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
