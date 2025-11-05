'use client';

import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { CONTACT_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { CheckCircle, Droplets } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";

const ceramicImage = PlaceHolderImages.find(p => p.id === "service-ceramic")!;
const galleryImages = [
  PlaceHolderImages.find(p => p.id === 'ceramic-process-1')!,
  PlaceHolderImages.find(p => p.id === 'ceramic-process-2')!,
  PlaceHolderImages.find(p => p.id === 'service-ceramic')!,
  PlaceHolderImages.find(p => p.id === 'gallery-car-2')!,
];

export default function CeramicCoatingPage() {
  const [selectedImage, setSelectedImage] = useState<ImagePlaceholder | null>(null);

  return (
    <>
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
              Ceramic coating is a liquid polymer that chemically bonds with your vehicle’s factory paint, creating a sacrificial layer of protection that is significantly more durable than traditional wax. It enhances gloss to extreme levels and provides superior resistance to chemicals, UV rays, and water spots, making your car easier to clean.
            </p>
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

        <div className="mt-16 lg:mt-24 grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card>
                <CardContent className="p-8">
                    <h3 className="font-headline text-2xl font-bold mb-6 text-primary">The Coating Process</h3>
                    <ol className="relative border-l border-primary/20 space-y-8">
                        <li className="ml-6">
                            <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">1</span>
                            <h4 className="font-bold text-lg">Surface Preparation</h4>
                            <p className="text-muted-foreground">A thorough wash and clay bar treatment removes all contaminants. This is the most crucial step for a strong bond.</p>
                        </li>
                        <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">2</span>
                            <h4 className="font-bold text-lg">Paint Correction</h4>
                            <p className="text-muted-foreground">We perform multi-stage paint correction to eliminate up to 95% of imperfections, creating a perfect canvas.</p>
                        </li>
                        <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">3</span>
                            <h4 className="font-bold text-lg">Coating Application</h4>
                            <p className="text-muted-foreground">The ceramic coating is applied panel by panel, ensuring even coverage. This is done in a controlled environment.</p>
                        </li>
                         <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">4</span>
                            <h4 className="font-bold text-lg">Infrared Curing</h4>
                            <p className="text-muted-foreground">We use infrared curing lamps to bake the coating, creating a harder, glossier, and more durable finish.</p>
                        </li>
                    </ol>
                </CardContent>
            </Card>
             <Card className="bg-primary/5">
                <CardContent className="p-8">
                    <h3 className="font-headline text-2xl font-bold mb-6 text-primary">Key Benefits</h3>
                    <ul className="space-y-4">
                        <li className="flex items-start"><Droplets className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Extreme Gloss and Shine:</span><p className="text-muted-foreground">Creates a deep, candy-like gloss that is unmatched by waxes or sealants.</p></div></li>
                        <li className="flex items-start"><Droplets className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Hydrophobic Properties:</span><p className="text-muted-foreground">Water beads up and rolls off the surface, taking dirt and grime with it.</p></div></li>
                        <li className="flex items-start"><Droplets className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">UV & Chemical Resistance:</span><p className="text-muted-foreground">Protects your paint from fading, oxidation, and damage from harsh chemicals.</p></div></li>
                        <li className="flex items-start"><Droplets className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Easier to Clean and Maintain:</span><p className="text-muted-foreground">The slick surface prevents dirt from sticking, making washes faster and easier.</p></div></li>
                    </ul>
                </CardContent>
            </Card>
        </div>

        <div className="mt-16 lg:mt-24">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">Ceramic Coating Gallery</h2>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {galleryImages.map((image, index) => (
                <div key={index} className="relative aspect-video rounded-lg overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 cursor-pointer" onClick={() => setSelectedImage(image)}>
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    data-ai-hint={image.imageHint}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10 ring-1 ring-inset ring-transparent group-hover:ring-primary/50 transition-all duration-300"></div>
                </div>
              ))}
            </div>
        </div>
      </div>

       {selectedImage && (
        <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
          <DialogContent className="max-w-5xl h-[90vh] flex flex-col p-0">
            <DialogHeader className="sr-only">
                <DialogTitle>{selectedImage.imageHint}</DialogTitle>
                <DialogDescription>{selectedImage.description}</DialogDescription>
            </DialogHeader>
            <div className="w-full h-2/3 relative">
              <Image
                src={selectedImage.imageUrl}
                alt={selectedImage.description}
                fill
                className="object-contain rounded-t-lg"
              />
            </div>
            <div className="w-full p-6 flex flex-col justify-center space-y-2 overflow-y-auto">
              <div className="space-y-2">
                <h2 className="text-2xl font-headline font-bold">{selectedImage.imageHint}</h2>
                <p className="text-base text-muted-foreground">
                  {selectedImage.description}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-primary mt-2">Instructions/Notes</h3>
                <p className="text-sm text-muted-foreground">This image shows {selectedImage.imageHint}. After application, avoid washing the vehicle for 7-10 days to allow the ceramic coating to fully cure.</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
