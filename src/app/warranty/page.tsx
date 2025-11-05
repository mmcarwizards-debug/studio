import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QrCode } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Warranty Information',
  description: 'Learn about our 5-year protection warranty for PPF and Ceramic services, ensuring transparency and trust.',
};

const warrantyCardImage = PlaceHolderImages.find(p => p.id === 'warranty-card')!;
const qrCodeImage = PlaceHolderImages.find(p => p.id === 'qr-code')!;

export default function WarrantyPage() {
  return (
    <div className="container py-16 lg:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">5-Year Protection Warranty</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          All our PPF and Ceramic services come with digital warranty cards for transparency and trust.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-headline text-2xl md:text-3xl font-bold mb-4">Our Commitment to Quality</h2>
          <div className="prose prose-invert lg:prose-lg max-w-none text-muted-foreground space-y-4">
            <p>
              We stand behind the quality of our work and the premium products we use. That's why our signature Paint Protection Film (PPF) and Ceramic Coating services are backed by a comprehensive 5-year warranty.
            </p>
            <p>
              This warranty covers defects such as yellowing, bubbling, cracking, and peeling, giving you peace of mind that your investment is protected. Our digital warranty system ensures you can access your warranty details anytime, anywhere.
            </p>
          </div>
        </div>
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="font-headline text-xl text-primary">Sample Digital Warranty Card</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-video rounded-md overflow-hidden border-2 border-primary/50 shadow-lg shadow-primary/20">
              <Image
                src={warrantyCardImage.imageUrl}
                alt={warrantyCardImage.description}
                data-ai-hint={warrantyCardImage.imageHint}
                fill
                className="object-cover"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-16 lg:mt-24">
        <Card className="bg-card">
          <CardContent className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              <h2 className="font-headline text-2xl md:text-3xl font-bold">Verify Your Warranty</h2>
              <p className="mt-4 text-muted-foreground">
                To ensure complete transparency, every client receives a unique QR code linked to their digital warranty card. Simply scan the code to view your service details, warranty period, and terms.
              </p>
              <p className="mt-4 text-muted-foreground">
                (Future option) We are also working on a system to let you verify your warranty status by simply entering your mobile number.
              </p>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <div className="p-4 bg-white rounded-lg">
                <Image
                  src={qrCodeImage.imageUrl}
                  alt={qrCodeImage.description}
                  data-ai-hint={qrCodeImage.imageHint}
                  width={150}
                  height={150}
                />
              </div>
              <Button variant="outline">
                <QrCode className="w-4 h-4 mr-2" />
                Scan to Verify
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
