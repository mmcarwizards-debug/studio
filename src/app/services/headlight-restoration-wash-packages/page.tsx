'use client';

import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { CONTACT_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Sun, Car } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";

const headlightImage = PlaceHolderImages.find(p => p.id === "gallery-car-1-after")!;
const galleryImages = [
  PlaceHolderImages.find(p => p.id === 'headlight-process-1')!,
  PlaceHolderImages.find(p => p.id === 'headlight-process-2')!,
  PlaceHolderImages.find(p => p.id === 'gallery-car-1-before')!,
  PlaceHolderImages.find(p => p.id === 'gallery-car-1-after')!,
];

export default function HeadlightWashPage() {
  const [selectedImage, setSelectedImage] = useState<ImagePlaceholder | null>(null);

  return (
    <>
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
              Dull, yellowed, and hazy headlights not only diminish your car's appearance but also significantly reduce visibility at night, compromising your safety. Our multi-step restoration process removes oxidation and restores optical clarity, finishing with a protective UV coating to keep them clear.
            </p>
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

        <div className="mt-16 lg:mt-24 grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card>
                <CardContent className="p-8">
                    <h3 className="font-headline text-2xl font-bold mb-6 text-primary">The Restoration Process</h3>
                    <ol className="relative border-l border-primary/20 space-y-8">
                        <li className="ml-6">
                            <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">1</span>
                            <h4 className="font-bold text-lg">Surface Cleaning</h4>
                            <p className="text-muted-foreground">The headlight and surrounding areas are thoroughly cleaned and masked off to protect the paint.</p>
                        </li>
                        <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">2</span>
                            <h4 className="font-bold text-lg">Wet Sanding</h4>
                            <p className="text-muted-foreground">We use multiple grits of fine sandpaper to carefully remove the oxidized and yellowed layer of plastic.</p>
                        </li>
                        <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">3</span>
                            <h4 className="font-bold text-lg">Compounding & Polishing</h4>
                            <p className="text-muted-foreground">A machine polisher with special compounds and polishes is used to restore optical clarity and shine.</p>
                        </li>
                         <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">4</span>
                            <h4 className="font-bold text-lg">UV Protective Coating</h4>
                            <p className="text-muted-foreground">A durable sealant is applied to protect the lens from future sun damage and oxidation.</p>
                        </li>
                    </ol>
                </CardContent>
            </Card>
             <Card className="bg-primary/5">
                <CardContent className="p-8">
                    <h3 className="font-headline text-2xl font-bold mb-6 text-primary">Key Benefits</h3>
                    <ul className="space-y-4">
                        <li className="flex items-start"><Sun className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Removes Oxidation & Haze:</span><p className="text-muted-foreground">Eliminates the yellow, cloudy appearance for a like-new look.</p></div></li>
                        <li className="flex items-start"><Sun className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Improves Night-time Visibility:</span><p className="text-muted-foreground">Restores headlight brightness, allowing you to see farther and wider on the road.</p></div></li>
                        <li className="flex items-start"><Sun className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Enhances Vehicle Appearance:</span><p className="text-muted-foreground">Clean, clear headlights can make an older car look years younger.</p></div></li>
                        <li className="flex items-start"><Car className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Premium Wash Packages:</span><p className="text-muted-foreground">Pair with our Basic, Premium, or Elite wash packages for a complete vehicle refresh.</p></div></li>
                    </ul>
                </CardContent>
            </Card>
        </div>

        <div className="mt-16 lg:mt-24">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">Headlight Restoration Gallery</h2>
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
                <p className="text-sm text-muted-foreground">This picture shows the dramatic difference our {selectedImage.imageHint} service makes. The UV coating is crucial for long-lasting clarity.</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
