import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CONTACT_INFO } from "@/lib/constants";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const services = [
  {
    title: "Paint Protection Film",
    description: "Ultimate defense against chips, scratches, and stains.",
    image: PlaceHolderImages.find(p => p.id === "service-ppf")!,
    href: "/services",
  },
  {
    title: "Ceramic Coating",
    description: "Long-lasting gloss and protection for a showroom shine.",
    image: PlaceHolderImages.find(p => p.id === "service-ceramic")!,
    href: "/services",
  },
  {
    title: "Interior Cleaning",
    description: "Deep cleaning and detailing for a pristine cabin.",
    image: PlaceHolderImages.find(p => p.id === "service-interior")!,
    href: "/services",
  },
  {
    title: "Bike Detailing",
    description: "Specialized care to make your two-wheeler stand out.",
    image: PlaceHolderImages.find(p => p.id === "service-bike")!,
    href: "/services",
  },
];

const reviews = [
  {
    name: "Rohan Kumar",
    review: "MM Car Wizards did an incredible job on my car. The PPF application was flawless. My car looks better than new!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=1"
  },
  {
    name: "Priya Sharma",
    review: "The ceramic coating is absolutely stunning. The gloss is insane and water just beads off. Highly recommended for anyone in Vijayawada.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=5"
  },
  {
    name: "Ankit Reddy",
    review: "Professional team and top-notch service. They transformed my bike's look with their detailing package. Will be back for more.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=3"
  },
  {
    name: "Suresh Patel",
    review: "Took my car for a deep interior clean. The attention to detail was impressive. It feels like a brand new car inside.",
    rating: 4,
    avatar: "https://i.pravatar.cc/150?img=8"
  },
];

const heroImage = PlaceHolderImages.find(p => p.id === "hero-main")!;

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
          priority
        />
        <div className="relative z-20 flex h-full flex-col items-center justify-center text-center text-white px-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold text-balance">
            Experience Luxury Car & Bike Detailing in Vijayawada
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-neutral-200 text-balance">
            Professional PPF | Ceramic Coating | Bike Detailing | Car Wash
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6">
              <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank">Book Your Slot Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold text-lg px-8 py-6">
              <Link href="#services">View Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Short Block */}
      <section className="py-16 lg:py-24 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">MM CAR WIZARDS</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            MM Car Wizards is Vijayawada’s trusted car & bike care studio specializing in Paint Protection Film (PPF), Ceramic Coating, and Premium Detailing. We use high-end products and the latest techniques to ensure your vehicle stays glossy, clean, and protected.
          </p>
        </div>
      </section>

      {/* Services Preview Section */}
      <section id="services" className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Signature Services</h2>
            <p className="mt-2 text-lg text-muted-foreground">Crafted for perfection, designed for enthusiasts.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <Link href={service.href} key={service.title} className="group">
                <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2">
                  <CardHeader className="p-0">
                    <div className="relative h-48 w-full">
                      <Image
                        src={service.image.imageUrl}
                        alt={service.image.description}
                        data-ai-hint={service.image.imageHint}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <h3 className="font-headline text-xl font-bold text-primary">{service.title}</h3>
                    <p className="mt-2 text-muted-foreground">{service.description}</p>
                    <div className="mt-4 text-primary font-semibold flex items-center group-hover:text-accent">
                      Learn More <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-16 lg:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Trusted by Enthusiasts</h2>
            <p className="mt-2 text-lg text-muted-foreground">Here's what our clients say about us.</p>
          </div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {reviews.map((review, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="flex flex-col justify-between h-full bg-background p-6">
                      <CardContent className="p-0">
                        <div className="flex items-center mb-4">
                          <Avatar>
                            <AvatarImage src={review.avatar} alt={review.name} />
                            <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="ml-4">
                            <p className="font-bold">{review.name}</p>
                            <div className="flex">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                              ))}
                              {[...Array(5 - review.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 text-muted-foreground" />
                              ))}
                            </div>
                          </div>
                        </div>
                        <p className="text-muted-foreground">"{review.review}"</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-12" />
            <CarouselNext className="mr-12" />
          </Carousel>
        </div>
      </section>

      {/* Offers Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="relative rounded-lg overflow-hidden p-8 md:p-12 min-h-[300px] flex items-center justify-center text-center">
            <div className="absolute inset-0 bg-black/60 z-10" />
            <Image
              src={PlaceHolderImages.find(p => p.id === "offer-banner")!.imageUrl}
              alt="Special offer background"
              data-ai-hint="abstract gold black"
              fill
              className="object-cover"
            />
            <div className="relative z-20">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-white">🎉 Diwali | Christmas | New Year Offers!</h2>
              <p className="mt-2 text-lg text-neutral-200">Limited time deals on our premium services.</p>
              <Button asChild size="lg" className="mt-6 bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
                <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank">Book Your Slot</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Strip */}
      <section className="bg-primary text-primary-foreground py-8">
        <div className="container mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center text-center gap-6">
          <div className="font-semibold text-lg">
            📍 Location: Vijayawada
          </div>
          <div className="font-semibold text-lg">
            <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" className="hover:underline">
              📞 WhatsApp: {CONTACT_INFO.phone}
            </Link>
          </div>
          <Button asChild variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-bold">
            <Link href={CONTACT_INFO.mapsLink} target="_blank">
              Get Directions <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
