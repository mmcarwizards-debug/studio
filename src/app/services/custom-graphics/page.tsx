'use client';

import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { CONTACT_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Brush, PenTool } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";

const customGraphicsImage = {
  imageUrl: "https://picsum.photos/seed/graphics/1080/720",
  description: "A car with custom racing stripes and decals.",
  imageHint: "car graphics"
};

const galleryImages = [
  PlaceHolderImages.find(p => p.id === 'graphics-process-1')!,
  PlaceHolderImages.find(p => p.id === 'graphics-process-2')!,
  { ...customGraphicsImage, id: 'custom-graphics-3', imageUrl: 'https://picsum.photos/seed/g3/600/400' },
  { ...customGraphicsImage, id: 'custom-graphics-4', imageUrl: 'https://picsum.photos/seed/g4/600/400' },
];

export default function CustomGraphicsPage() {
  const [selectedImage, setSelectedImage] = useState<ImagePlaceholder | null>(null);

  return (
    <>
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
              From subtle accents and racing stripes to full-body wraps and custom decals, our design and installation team can bring your vision to life. We use high-quality vinyl from top brands and precision cutting techniques to ensure a perfect, long-lasting finish for your car or bike.
            </p>
             <Button asChild size="lg" className="mt-6">
              <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi, I want to inquire about Custom Graphics.`} target="_blank">Discuss Your Design</Link>
            </Button>
          </div>
        </div>

        <div className="mt-16 lg:mt-24 grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card>
                <CardContent className="p-8">
                    <h3 className="font-headline text-2xl font-bold mb-6 text-primary">The Graphics Process</h3>
                    <ol className="relative border-l border-primary/20 space-y-8">
                        <li className="ml-6">
                            <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">1</span>
                            <h4 className="font-bold text-lg">Consultation & Design</h4>
                            <p className="text-muted-foreground">We work with you to understand your idea and create a digital mockup of the graphics on your vehicle.</p>
                        </li>
                        <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">2</span>
                            <h4 className="font-bold text-lg">Material Selection & Printing</h4>
                            <p className="text-muted-foreground">Choose from a wide range of colors and finishes. We then print and cut the vinyl using high-precision plotters.</p>
                        </li>
                        <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">3</span>
                            <h4 className="font-bold text-lg">Surface Preparation</h4>
                            <p className="text-muted-foreground">The vehicle's surface is decontaminated and prepped to ensure maximum adhesion and a smooth finish.</p>
                        </li>
                         <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">4</span>
                            <h4 className="font-bold text-lg">Professional Installation</h4>
                            <p className="text-muted-foreground">Our installers meticulously apply the graphics, ensuring perfect alignment and a bubble-free result.</p>
                        </li>
                    </ol>
                </CardContent>
            </Card>
             <Card className="bg-primary/5">
                <CardContent className="p-8">
                    <h3 className="font-headline text-2xl font-bold mb-6 text-primary">Key Benefits</h3>
                    <ul className="space-y-4">
                        <li className="flex items-start"><PenTool className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Complete Personalization:</span><p className="text-muted-foreground">Reflect your style with unique designs, from racing stripes to full custom wraps.</p></div></li>
                        <li className="flex items-start"><PenTool className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Business Branding:</span><p className="text-muted-foreground">Turn your vehicle into a mobile billboard with professional company logos and branding.</p></div></li>
                        <li className="flex items-start"><Brush className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">High-Quality Vinyl Materials:</span><p className="text-muted-foreground">We use premium, durable vinyl that is rated for automotive use and resists fading.</p></div></li>
                        <li className="flex items-start"><Brush className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Paint Protection:</span><p className="text-muted-foreground">Vinyl wraps can also act as a protective layer for the underlying paint, similar to PPF.</p></div></li>
                    </ul>
                </CardContent>
            </Card>
        </div>

        <div className="mt-16 lg:mt-24">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">Custom Graphics Gallery</h2>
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
                <p className="text-sm text-muted-foreground">This image shows an example of {selectedImage.imageHint}. Vinyl graphics can be removed professionally without damaging the original paint.</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
