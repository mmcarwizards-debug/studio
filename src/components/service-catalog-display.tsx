'use client';

import { Badge } from "./ui/badge";

type LineType = 'category' | 'service' | 'features' | 'price' | 'description' | 'empty';

const getLineType = (line: string): LineType => {
  if (line.trim() === '') return 'empty';
  if (line === line.toUpperCase() && line.trim().length > 3) return 'category';
  if (line.trim().endsWith(':')) return 'service';
  if (line.includes('|')) return 'features';
  if (line.toLowerCase().includes('starting price:')) return 'price';
  return 'description';
};

export function ServiceCatalogDisplay({ content }: { content: string }) {
  const lines = content.split('\n');

  return (
    <div className="space-y-8">
      {lines.map((line, index) => {
        const type = getLineType(line);
        switch (type) {
          case 'category':
            return <h2 key={index} className="font-headline text-3xl font-bold text-primary pt-6 border-t first:pt-0 first:border-t-0">{line}</h2>;
          case 'service':
            return <h3 key={index} className="font-headline text-xl font-bold">{line}</h3>;
          case 'features':
            return (
              <div key={index} className="flex flex-wrap gap-2">
                {line.split('|').map(feature => (
                  <Badge key={feature} variant="secondary" className="border border-primary/20 text-primary/90">
                    {feature.trim()}
                  </Badge>
                ))}
              </div>
            );
          case 'price':
            return <p key={index} className="font-bold text-lg text-accent">{line}</p>;
          case 'description':
            return <p key={index} className="text-muted-foreground">{line}</p>;
          case 'empty':
             // Add a larger space after a price line
            if (index > 0 && getLineType(lines[index - 1]) === 'price') {
                 return <div key={index} className="py-4"></div>
            }
            return null;
          default:
            return <p key={index}>{line}</p>;
        }
      })}
    </div>
  );
}
