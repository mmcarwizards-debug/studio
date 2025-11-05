import Image from "next/image";
import { CheckCircle } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about MM Car Wizards, Vijayawada’s trusted car & bike care studio specializing in Paint Protection Film (PPF), Ceramic Coating, and Premium Detailing.',
};

const whyChooseUs = [
  "Certified Technicians",
  "Premium Products (UltrashieldX, Paintgard, Ceramic Pro)",
  "5-Year Warranty on PPF",
  "1000+ Vehicles Detailed",
  "Trusted by Car Enthusiasts",
];

const galleryImages = [
  PlaceHolderImages.find(p => p.id === 'about-studio')!,
  PlaceHolderImages.find(p => p.id === 'about-staff')!,
  PlaceHolderImages.find(p => p.id === 'service-interior')!,
  PlaceHolderImages.find(p => p.id === 'service-bike')!,
];

const personImage = {
  imageUrl: "https://picsum.photos/seed/person/600/600",
  description: "A professional car detailer standing in a workshop.",
  imageHint: "car detailer person",
};

export default function AboutPage() {
  return (
    <div className="container py-16 lg:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">About MM CAR WIZARDS</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Your Vehicle's Best Friend in Vijayawada.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex justify-center">
            <div className="relative w-64 h-64">
                <Image
                    src={personImage.imageUrl}
                    alt={personImage.description}
                    data-ai-hint={personImage.imageHint}
                    width={256}
                    height={256}
                    className="object-cover rounded-full aspect-square"
                />
                <div className="absolute inset-0 rounded-full animate-glow-pulse" />
            </div>
        </div>
        <div className="prose prose-invert lg:prose-xl max-w-none">
          <h2 className="font-headline text-2xl font-bold text-primary">Driven by Passion, Defined by Quality</h2>
          <p>
            At MM Car Wizards, we deliver professional detailing services for both cars and bikes. With years of experience and certified detailing experts, we ensure a showroom finish every time. From daily drivers to premium machines, we provide care that matches your passion.
          </p>
          <p>
            Our mission is simple: to provide an unparalleled level of quality and service. We believe every vehicle deserves to look its absolute best, and our team is dedicated to achieving that through meticulous workmanship and the use of industry-leading products.
          </p>
        </div>
      </div>

       <div className="mt-16 lg:mt-24">
          <Card className="bg-card">
            <CardContent className="p-8">
              <h3 className="font-headline text-2xl font-bold mb-6 text-primary text-center">Why Choose Us?</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {whyChooseUs.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-6 w-6 text-primary mr-4" />
                    <span className="text-lg text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

      <div className="mt-16 lg:mt-24">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Studio Gallery</h2>
          <p className="mt-2 text-lg text-muted-foreground">A Glimpse Into Our World of Perfection.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div key={index} className="relative aspect-square rounded-lg overflow-hidden group">
              <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
