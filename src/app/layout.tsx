import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CONTACT_INFO, SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";
import FloatingWhatsapp from "@/components/floating-whatsapp";
import { ThemeProvider } from "@/components/providers";

export const metadata: Metadata = {
  title: {
    template: `%s | ${SITE_NAME}`,
    default: `${SITE_NAME} - Premium Car & Bike Detailing in Vijayawada`,
  },
  description: SITE_DESCRIPTION,
  keywords: ["Car Detailing Vijayawada", "Bike PPF Vijayawada", "Paint Protection Film Vijayawada", "Ceramic Coating Vijayawada"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2/family=Poppins&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <FloatingWhatsapp phone={CONTACT_INFO.whatsapp} />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
