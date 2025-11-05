import Image from "next/image";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CONTACT_INFO } from "@/lib/constants";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Explore our premium car and bike detailing services in Vijayawada, including Paint Protection Film (PPF), Ceramic Coating, Interior Cleaning, and more.',
};

const carServices = [
  {
    title: "Paint Protection Film (PPF)",
    features: "190 Micron | Self-Healing | Hydrophobic | 5-Year Warranty",
    description: "Protects against UV, stains, chips, and swirl marks, preserving your car's factory paint in pristine condition.",
    image: PlaceHolderImages.find(p => p.id === 'service-ppf')!,
  },
  {
    title: "Ceramic Coating",
    features: "Extreme Gloss | UV Protection | Easy Cleaning",
    description: "A liquid polymer that bonds with the factory paint, creating a long-lasting layer of protection and a stunning, durable shine.",
    image: PlaceHolderImages.find(p => p.id === 'service-ceramic')!,
  },
  {
    title: "Interior Deep Cleaning",
    features: "Vacuuming | Steam Wash | Fabric & Leather Treatment",
    description: "Revitalize your car's interior with our comprehensive cleaning process that removes dirt, stains, and allergens.",
    image: PlaceHolderImages.find(p => p.id === 'service-interior')!,
  },
  {
    title: "Headlight Restoration & Wash Packages",
    features: "Restores Clarity | Improves Safety | Basic to Premium Washes",
    description: "Improve night-time visibility by restoring yellowed, hazy headlights. Combine with our wash packages for a complete refresh.",
    image: PlaceHolderImages.find(p => p.id === 'gallery-car-1-after')!,
  },
];

const bikeServices = [
  {
    title: "Bike PPF (Full Body & Partial)",
    features: "Scratch Resistant | High Gloss | Custom Fit",
    description: "Keeps your bike's paint glossy and protected from scratches, stone chips, and environmental damages.",
    image: PlaceHolderImages.find(p => p.id === 'service-bike')!,
  },
  {
    title: "Bike Ceramic Coating",
    features: "Deep Gloss | Hydrophobic | Simplified Maintenance",
    description: "Enhance your bike's appearance with a slick, glossy finish that makes cleaning a breeze.",
    image: PlaceHolderImages.find(p => p.id === 'gallery-bike-1-after')!,
  },
  {
    title: "Chain & Engine Detailing",
    features: "Cleaning | Polishing | Waxing",
    description: "A focused service to clean and protect the heart of your machine, ensuring performance and aesthetics.",
    image: PlaceHolderImages.find(p => p.id === 'gallery-bike-2')!,
  },
];

const addons = [
  { title: "Windshield Coating", description: "Improves visibility during rain and reduces glare." },
  { title: "Alloy Polishing", description: "Restores the shine to your wheels, removing brake dust and grime." },
  { title: "Dashboard UV Protection", description: "Prevents fading and cracking of your dashboard plastics and vinyl." },
];

function ServiceCard({ service }: { service: typeof carServices[0] }) {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="p-0">
        <div className="relative aspect-video w-full">
          <Image
            src={service.image.imageUrl}
            alt={service.image.description}
            data-ai-hint={service.image.imageHint}
            fill
            className="object-cover rounded-t-lg"
          />
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <CardTitle className="font-headline text-xl text-primary">{service.title}</CardTitle>
        <p className="text-sm text-amber-300/80 mt-2 font-semibold">{service.features}</p>
        <p className="mt-3 text-muted-foreground">{service.description}</p>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full">
          <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi, I'm interested in the ${service.title} service.`} target="_blank">Book Now</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function ServicesPage() {
  return (
    <div className="container py-16 lg:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Our Detailing Services</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Precision, Passion, and Perfection for every vehicle we touch.
        </p>
      </div>

      <Tabs defaultValue="cars" className="mt-12 w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-lg mx-auto">
          <TabsTrigger value="cars">Car Detailing</TabsTrigger>
          <TabsTrigger value="bikes">Bike Detailing</TabsTrigger>
          <TabsTrigger value="addons">Add-Ons</TabsTrigger>
        </TabsList>
        <TabsContent value="cars" className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {carServices.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="bikes" className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bikeServices.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="addons" className="mt-8">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Service Add-Ons</CardTitle>
                <p className="text-muted-foreground pt-2">Enhance your detailing package with these extra services.</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {addons.map((addon) => (
                    <li key={addon.title} className="p-4 rounded-lg border bg-background">
                      <h4 className="font-bold text-lg">{addon.title}</h4>
                      <p className="text-muted-foreground text-sm">{addon.description}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
               <CardFooter>
                <Button asChild className="w-full">
                    <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi, I'm interested in your add-on services.`} target="_blank">Inquire About Add-ons</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
