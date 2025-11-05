import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { CONTACT_INFO } from "@/lib/constants";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Offers & Pricing',
  description: 'Find the perfect detailing plan for your vehicle. Explore our pricing for PPF, ceramic coating, and wash packages.',
};

const plans = [
  {
    name: "Basic",
    includes: "Wash + Wax",
    price: "₹1,499",
    features: [
      "Exterior Foam Wash",
      "Premium Wax Application",
      "Tire Dressing",
    ]
  },
  {
    name: "Premium",
    includes: "Interior + Exterior Detailing",
    price: "₹3,999",
    features: [
      "All Basic features",
      "Interior Vacuum & Wipedown",
      "Dashboard Polishing",
      "Exterior Clay Bar Treatment",
    ]
  },
  {
    name: "PPF Full Body",
    includes: "190 Micron PPF + 5-Year Warranty",
    price: "₹45,000 onwards",
    features: [
      "Complete Vehicle Coverage",
      "Self-Healing 190 Micron PPF",
      "Protection from Scratches & Chips",
      "5-Year Digital Warranty",
    ]
  },
];

export default function PricingPage() {
  return (
    <div className="container py-16 lg:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Choose Your Shine Plan</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Transparent pricing for world-class detailing services. Find the perfect package for your needs.
        </p>
      </div>
      
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {plans.map((plan) => (
          <Card key={plan.name} className={`flex flex-col h-full ${plan.name === 'Premium' ? 'border-primary shadow-lg shadow-primary/20' : ''}`}>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{plan.name}</CardTitle>
              <CardDescription>{plan.includes}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-4xl font-bold mb-6">{plan.price}</p>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className="w-4 h-4 mr-2 text-green-400" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi, I'd like to book the ${plan.name} plan.`} target="_blank">Book Now</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-16 text-center">
        <h2 className="font-headline text-3xl font-bold">Need More Details?</h2>
        <p className="mt-2 text-muted-foreground">Download our brochure or view our full AI-generated service catalog.</p>
        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild variant="outline">
            <Link href="/MM-Car-Wizards-Brochure.pdf" target="_blank">📄 Download PPF Brochure</Link>
          </Button>
          <Button size="lg" asChild>
            <Link href="/catalog">✨ View Full Service Catalog (AI)</Link>
          </Button>
        </div>
      </div>

      <div className="mt-16">
        <Card className="bg-primary/10 border-primary/30">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-primary">Special Offers</CardTitle>
            <CardDescription>
              Don't miss out on our limited-time festive and monthly discounts!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-lg">
              We are currently running a <span className="font-bold text-primary">15% discount on all Ceramic Coating</span> packages. Offer valid for a limited period. Contact us on WhatsApp to claim your discount!
            </p>
          </CardContent>
          <CardFooter>
            <Button asChild>
              <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi, I want to know more about the special offers.`} target="_blank">Claim Offer Now</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
