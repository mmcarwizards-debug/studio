'use client';

import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { CONTACT_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";

const interiorImage = PlaceHolderImages.find(p => p.id === "service-interior")!;
const galleryImages = [
  PlaceHolderImages.find(p => p.id === 'interior-process-1')!,
  PlaceHolderImages.find(p => p.id === 'interior-process-2')!,
  PlaceHolderImages.find(p => p.id === 'about-staff')!,
  PlaceHolderImages.find(p => p.id === 'service-interior')!,
];

export default function InteriorCleaningPage() {
  const [selectedImage, setSelectedImage] = useState<ImagePlaceholder | null>(null);

  return (
    <>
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
             <h2 className="font-headline text-2xl font-bold text-primary">A Cabin You'll Love to Be In</h2>
             <p>
             Our interior deep cleaning service is a comprehensive, meticulous process that removes dirt, dust, tough stains, and allergens from every nook and cranny. We treat all surfaces including seats, carpets, dashboard, and door panels to bring back that showroom feel.
            </p>
             <Button asChild size="lg" className="mt-6">
              <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi, I'm interested in Interior Deep Cleaning.`} target="_blank">Refresh Your Interior</Link>
            </Button>
          </div>
        </div>

        <div className="mt-16 lg:mt-24 grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card>
                <CardContent className="p-8">
                    <h3 className="font-headline text-2xl font-bold mb-6 text-primary">Our Cleaning Process</h3>
                    <ol className="relative border-l border-primary/20 space-y-8">
                        <li className="ml-6">
                            <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">1</span>
                            <h4 className="font-bold text-lg">Complete Air Purge & Vacuum</h4>
                            <p className="text-muted-foreground">We use compressed air to blow out dirt from tight spaces, followed by a thorough vacuuming of all surfaces.</p>
                        </li>
                        <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">2</span>
                            <h4 className="font-bold text-lg">Upholstery & Carpet Shampoo</h4>
                            <p className="text-muted-foreground">Seats, carpets, and floor mats are shampooed and steam-cleaned to lift deep-seated dirt and stains.</p>
                        </li>
                        <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">3</span>
                            <h4 className="font-bold text-lg">Surface Detailing & Dressing</h4>
                            <p className="text-muted-foreground">Dashboard, door panels, and all vinyl/plastic surfaces are cleaned and conditioned with a UV-protectant dressing.</p>
                        </li>
                         <li className="ml-6">
                             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 text-primary-foreground font-bold">4</span>
                            <h4 className="font-bold text-lg">Odor Neutralization</h4>
                            <p className="text-muted-foreground">We finish with an odor eliminator treatment that destroys bacteria, leaving the cabin smelling fresh and clean.</p>
                        </li>
                    </ol>
                </CardContent>
            </Card>
             <Card className="bg-primary/5">
                <CardContent className="p-8">
                    <h3 className="font-headline text-2xl font-bold mb-6 text-primary">Key Benefits</h3>
                    <ul className="space-y-4">
                        <li className="flex items-start"><Sparkles className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Full Vacuuming & Dusting:</span><p className="text-muted-foreground">Removes all loose debris and dust for a spotless foundation.</p></div></li>
                        <li className="flex items-start"><Sparkles className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Fabric & Leather Treatment:</span><p className="text-muted-foreground">Cleans, conditions, and protects your seats and upholstery from wear and tear.</p></div></li>
                        <li className="flex items-start"><Sparkles className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Dashboard & Console Polishing:</span><p className="text-muted-foreground">Restores a rich, satin finish to all plastic, vinyl, and rubber surfaces.</p></div></li>
                        <li className="flex items-start"><Sparkles className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Odor Neutralization:</span><p className="text-muted-foreground">Eliminates unpleasant smells from their source, rather than just masking them.</p></div></li>
                         <li className="flex items-start"><Sparkles className="h-6 w-6 mr-3 text-primary shrink-0 mt-1" /><div><span className="font-bold">Healthier Environment:</span><p className="text-muted-foreground">Removes allergens, bacteria, and dust mites for a cleaner cabin air.</p></div></li>
                    </ul>
                </CardContent>
            </Card>
        </div>

        <div className="mt-16 lg:mt-24">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">Interior Transformation Gallery</h2>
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
                <p className="text-sm text-muted-foreground">This image highlights the result of {selectedImage.imageHint}. To maintain a clean interior, we recommend regular vacuuming and using quality interior protectants.</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
