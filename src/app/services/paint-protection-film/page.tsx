'use client';

import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { CONTACT_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { CheckCircle, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";

const ppfImage = PlaceHolderImages.find(p => p.id === "service-ppf")!;
const galleryImages = [
  PlaceHolderImages.find(p => p.id === 'ppf-process-1')!,
  PlaceHolderImages.find(p => p.id === 'ppf-process-2')!,
  PlaceHolderImages.find(p => p.id === 'gallery-car-1-after')!,
  PlaceHolderImages.find(p => p.id === 'service-ppf')!,
];

export default function PpfPage() {
  const [selectedImage, setSelectedImage] = useState<ImagePlaceholder | null>(null);

  return (
    <>
      <div className="container py-16 lg:py-24">
        <div className="text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Paint Protection Film (PPF)</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            The ultimate invisible shield for your vehicle's paintwork.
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
            <h2 className="font-headline text-2xl font-bold text-primary">What is PPF?</h2>
            <p>
              Paint Protection Film is a transparent, durable thermoplastic urethane film applied to your vehicle's surfaces. It protects your valuable paint from scratches, rock chips, bird droppings, and environmental contaminants. It's self-healing and preserves your car's factory finish, maintaining its resale value.
            </p>
            <Button asChild size="lg" className="mt-6">
              <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi, I'm interested in the PPF service.`} target="_blank">Get a Quote</Link>
            </Button>
          </div>
        </div>

        <div className="mt-16 lg:mt-24 grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card>
                <CardContent className="p-8">
                    <h3 className="font-headline text-2xl font-bold mb-6 text-primary">The PPF Process</h3>
                    <ol className="relative border-l border-primary/20 space-y-8">
                        <li className="ml-6">
                            <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">1</span>
                            <h4 className="font-bold text-lg">Decontamination Wash</h4>
                            <p className="text-muted-foreground">The vehicle undergoes a multi-stage wash to remove all dirt, grime, and embedded contaminants from the paint surface.</p>
                        </li>
                        <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">2</span>
                            <h4 className="font-bold text-lg">Paint Correction</h4>
                            <p className="text-muted-foreground">We perform paint correction to remove any swirls or minor scratches, ensuring the paint is perfect before sealing it under the film.</p>
                        </li>
                        <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">3</span>
                            <h4 className="font-bold text-lg">Precision Application</h4>
                            <p className="text-muted-foreground">Our certified technicians apply the pre-cut PPF panels to each section of the vehicle with meticulous care, ensuring seamless coverage.</p>
                        </li>
                         <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">4</span>
                            <h4 className="font-bold text-lg">Curing & Final Inspection</h4>
                            <p className="text-muted-foreground">The film is left to cure, and a final quality check is performed to guarantee a flawless, bubble-free finish.</p>
                        </li>
                    </ol>
                </CardContent>
            </Card>
             <Card className="bg-primary/5">
                <CardContent className="p-8">
                    <h3 className="font-headline text-2xl font-bold mb-6 text-primary">Key Benefits</h3>
                    <ul className="space-y-4">
                        <li className="flex items-start"><ShieldCheck className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Self-Healing Properties:</span><p className="text-muted-foreground">Minor scratches and swirl marks disappear with heat.</p></div></li>
                        <li className="flex items-start"><ShieldCheck className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">5-Year Warranty:</span><p className="text-muted-foreground">Our work is backed by a comprehensive warranty against defects.</p></div></li>
                        <li className="flex items-start"><ShieldCheck className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Hydrophobic & Stain Resistant:</span><p className="text-muted-foreground">Repels water and prevents staining from bird droppings, acid rain, and more.</p></div></li>
                        <li className="flex items-start"><ShieldCheck className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Crystal Clear Finish:</span><p className="text-muted-foreground">Optically clear film that enhances the gloss and depth of your paint.</p></div></li>
                         <li className="flex items-start"><ShieldCheck className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Preserves Resale Value:</span><p className="text-muted-foreground">Keeps your factory paint in pristine condition, a major plus for future buyers.</p></div></li>
                    </ul>
                </CardContent>
            </Card>
        </div>

        <div className="mt-16 lg:mt-24">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">PPF Application Gallery</h2>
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
                <p className="text-sm text-muted-foreground">This image showcases the {selectedImage.imageHint} stage. For best results, PPF should not be washed for 7 days after application to allow for proper curing.</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
