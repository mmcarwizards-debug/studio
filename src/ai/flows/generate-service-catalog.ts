'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a service catalog using AI. The catalog describes each service in detail, including benefits and pricing.
 *
 * - generateServiceCatalog - A function that generates the service catalog.
 * - GenerateServiceCatalogInput - The input type for the generateServiceCatalog function (currently empty).
 * - GenerateServiceCatalogOutput - The return type for the generateServiceCatalog function (a string containing the catalog content).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateServiceCatalogInputSchema = z.object({});
export type GenerateServiceCatalogInput = z.infer<typeof GenerateServiceCatalogInputSchema>;

const GenerateServiceCatalogOutputSchema = z.object({
  catalog: z.string().describe('The generated service catalog content.'),
});
export type GenerateServiceCatalogOutput = z.infer<typeof GenerateServiceCatalogOutputSchema>;

export async function generateServiceCatalog(input: GenerateServiceCatalogInput): Promise<GenerateServiceCatalogOutput> {
  return generateServiceCatalogFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateServiceCatalogPrompt',
  input: {schema: GenerateServiceCatalogInputSchema},
  output: {schema: GenerateServiceCatalogOutputSchema},
  prompt: `You are an expert marketing assistant for a premium car and bike detailing studio called MM Car Wizards. Your task is to generate a comprehensive service catalog that describes each service offered, including its benefits and starting price. The catalog should be well-formatted and easy to read. The primary colors are Black and Gold.

Consider the following services:

CAR DETAILING
Paint Protection Film (PPF):
190 Micron | Self-Healing | Hydrophobic | 5-Year Warranty
Protects against UV, stains, chips, and swirl marks.
Starting Price: ₹45,000 onwards
Ceramic Coating:
Long-lasting shine and protection from contaminants.
Starting Price: ₹3,999
Interior Deep Cleaning:
Vacuuming, steam wash, and fabric treatment.
Starting Price: ₹3,999
Headlight Restoration:
Restores clarity and brightness to headlights.
Starting Price: ₹1,499
Wash Packages:
Basic Wash + Wax. Starting Price: ₹1,499

BIKE DETAILING
Bike PPF (Full Body & Partial):
Keeps paint glossy and protected from scratches.
Bike Ceramic Coating:
Gloss + Easy maintenance.
Chain & Engine Cleaning, Polishing, Waxing

ADD-ONS
Windshield Coating
Alloy Polishing
Dashboard UV Protection

Format the catalog with titles and descriptions for each service, including its starting price. Ensure a professional and premium feel.
`,
});

const generateServiceCatalogFlow = ai.defineFlow(
  {
    name: 'generateServiceCatalogFlow',
    inputSchema: GenerateServiceCatalogInputSchema,
    outputSchema: GenerateServiceCatalogOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
