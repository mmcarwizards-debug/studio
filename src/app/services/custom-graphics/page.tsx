import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CONTACT_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Custom Graphics',
  description: 'Personalize your ride with our custom vehicle graphics and decals in Vijayawada.',
};

const customGraphicsImage = {
  imageUrl: "https://picsum.photos/seed/graphics/1080/720",
  description: "A car with custom racing stripes and decals.",
  imageHint: "car graphics"
};

export default function CustomGraphicsPage() {
  return (
    <div className="container py-16 lg:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Custom Graphics</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Make a statement and stand out from the crowd.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
           <Image
            src={customGraphicsImage.imageUrl}
            alt={customGraphicsImage.description}
            data-ai-hint={customGraphicsImage.imageHint}
            fill
            className="object-cover"
          />
        </div>
        <div className="prose prose-invert lg:prose-xl max-w-none">
           <h2 className="font-headline text-2xl font-bold text-primary">Your Vision, Our Expertise</h2>
           <p>
            From subtle accents to full-body wraps and custom decals, our team can bring your vision to life. We use high-quality vinyl and precision cutting techniques to ensure a perfect, long-lasting finish for your car or bike.
          </p>
          <ul className="space-y-2">
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Racing Stripes & Decals</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Partial & Full Wraps</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> Business Branding</li>
            <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-3 text-primary" /> High-Quality Vinyl Materials</li>
          </ul>
           <Button asChild size="lg" className="mt-6">
            <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi, I want to inquire about Custom Graphics.`} target="_blank">Discuss Your Design</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
