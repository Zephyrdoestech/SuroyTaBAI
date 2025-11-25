import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Construction } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ItineraryPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'itinerary-hero');

  return (
    <div className="flex flex-col gap-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">
          Itinerary Planner
        </h1>
        <p className="text-lg text-muted-foreground">
          Create and manage your personalized Cebu travel schedules.
        </p>
      </header>

      <Card>
        <CardHeader className="p-0">
          {heroImage && (
            <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                data-ai-hint={heroImage.imageHint}
                fill
                className="object-cover"
              />
            </div>
          )}
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted bg-background p-12 text-center">
            <div className="rounded-full bg-primary/10 p-3">
              <Construction className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-xl font-semibold">Feature Under Construction</h2>
            <p className="max-w-md text-muted-foreground">
              Our Itinerary Planner is coming soon! You'll be able to create personalized travel itineraries with scheduling and reminders right here.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
