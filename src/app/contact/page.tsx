import { BookingForm } from "@/components/booking-form";
import { CONTACT_INFO } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact & Booking',
  description: 'Book your car or bike detailing service in Vijayawada. Contact us via our form, phone, or visit our studio.',
};

export default function ContactPage() {
  return (
    <div className="container py-16 lg:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Contact & Booking</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Ready to give your vehicle the ultimate treatment? Fill out the form below or contact us directly.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Book Your Service</CardTitle>
          </CardHeader>
          <CardContent>
            <BookingForm />
          </CardContent>
        </Card>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Contact Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 mr-4 mt-1 text-primary" />
                <a href={CONTACT_INFO.mapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-primary">{CONTACT_INFO.address}</a>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-4 text-primary" />
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-primary">{CONTACT_INFO.phone}</a>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 mr-4 text-primary" />
                <span>{CONTACT_INFO.workingHours}</span>
              </div>
            </CardContent>
          </Card>

          <div>
             <div className="aspect-video w-full overflow-hidden rounded-lg border-2 border-primary/30">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.461971167129!2d80.6558669759249!3d16.50284882798858!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fab65c694165%3A0x6e37675276af8649!2sMM%20CAR%20WIZARDS!5e0!3m2!1sen!2sin!4v1700000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="MM Car Wizards Location"
                ></iframe>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
