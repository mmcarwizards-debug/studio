'use client';

import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

const carGallery = {
  beforeAfter: [
    {
      before: PlaceHolderImages.find(p => p.id === 'gallery-car-1-before')!,
      after: PlaceHolderImages.find(p => p.id === 'gallery-car-1-after')!,
    }
  ],
  grid: [
    PlaceHolderImages.find(p => p.id === 'service-ceramic')!,
    PlaceHolderImages.find(p => p.id === 'service-ppf')!,
    PlaceHolderImages.find(p => p.id === 'service-interior')!,
    PlaceHolderImages.find(p => p.id === 'gallery-car-2')!,
  ]
};

const bikeGallery = {
  beforeAfter: [
    {
      before: PlaceHolderImages.find(p => p.id === 'gallery-bike-1-before')!,
      after: PlaceHolderImages.find(p => p.id === 'gallery-bike-1-after')!,
    }
  ],
  grid: [
    PlaceHolderImages.find(p => p.id === 'service-bike')!,
    PlaceHolderImages.find(p => p.id === 'gallery-bike-2')!,
  ]
};

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<ImagePlaceholder | null>(null);

  const handleImageClick = (image: ImagePlaceholder) => {
    setSelectedImage(image);
  };

  const handleCloseDialog = () => {
    setSelectedImage(null);
  };

  return (
    <div className="container py-16 lg:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Our Work in Pictures</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          The proof is in the polish. Explore our gallery of transformations.
        </p>
        <div className="mt-8">
            <Button>
                <Upload className="mr-2 h-4 w-4" /> Upload Media
            </Button>
        </div>
      </div>

      <Tabs defaultValue="cars" className="mt-12 w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-sm mx-auto">
          <TabsTrigger value="cars">Cars</TabsTrigger>
          <TabsTrigger value="bikes">Bikes</TabsTrigger>
        </TabsList>
        <TabsContent value="cars" className="mt-8">
          <div className="space-y-12">
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-center text-primary">Before &amp; After</h2>
            {carGallery.beforeAfter.map((item, index) => (
              <BeforeAfterSlider 
                key={index} 
                before={item.before} 
                after={item.after} 
              />
            ))}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {carGallery.grid.map((image, index) => (
                <div key={index} className="relative aspect-video rounded-lg overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 cursor-pointer" onClick={() => handleImageClick(image)}>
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
        </TabsContent>
        <TabsContent value="bikes" className="mt-8">
          <div className="space-y-12">
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-center text-primary">Before &amp; After</h2>
            {bikeGallery.beforeAfter.map((item, index) => (
              <BeforeAfterSlider 
                key={index} 
                before={item.before} 
                after={item.after} 
              />
            ))}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {bikeGallery.grid.map((image, index) => (
                <div key={index} className="relative aspect-video rounded-lg overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 cursor-pointer" onClick={() => handleImageClick(image)}>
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
        </TabsContent>
      </Tabs>
       {selectedImage && (
        <Dialog open={!!selectedImage} onOpenChange={(open) => !open && handleCloseDialog()}>
          <DialogContent className="max-w-4xl h-[80vh] flex flex-col md:flex-row p-0">
             <DialogHeader className="sr-only">
                <DialogTitle>{selectedImage.imageHint}</DialogTitle>
                <DialogDescription>{selectedImage.description}</DialogDescription>
            </DialogHeader>
            <div className="w-full md:w-2/3 h-1/2 md:h-full relative">
              <Image
                src={selectedImage.imageUrl}
                alt={selectedImage.description}
                fill
                className="object-contain rounded-l-lg"
              />
            </div>
            <div className="w-full md:w-1/3 p-6 flex flex-col justify-center space-y-4 overflow-y-auto">
              <div className="space-y-2">
                <h2 className="text-2xl font-headline font-bold">{selectedImage.imageHint}</h2>
                <p className="text-base text-muted-foreground">
                  {selectedImage.description}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-primary">Instructions</h3>
                <p className="text-sm text-muted-foreground">This is an example instruction for this image.</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
