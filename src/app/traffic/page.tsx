import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Car, Clock, WifiOff } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type TrafficStatus = 'Light' | 'Moderate' | 'Heavy';

const trafficData: { road: string; status: TrafficStatus; time: string; imageId: string }[] = [
  { road: 'Osmeña Blvd', status: 'Heavy', time: '5 min ago', imageId: 'traffic-heavy' },
  { road: 'Colon St', status: 'Moderate', time: '2 min ago', imageId: 'traffic-moderate' },
  { road: 'SRP Coastal Road', status: 'Light', time: '1 min ago', imageId: 'traffic-light' },
  { road: 'Mactan-Mandaue Bridge', status: 'Moderate', time: '3 min ago', imageId: 'traffic-moderate' },
  { road: 'Gorordo Ave', status: 'Heavy', time: '4 min ago', imageId: 'traffic-heavy' },
  { road: 'Cebu Transcentral Hwy', status: 'Light', time: '2 min ago', imageId: 'traffic-light' },
];

const statusStyles: Record<TrafficStatus, string> = {
  Light: 'bg-green-500/20 text-green-700 border-green-500/30 dark:text-green-400',
  Moderate: 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30 dark:text-yellow-400',
  Heavy: 'bg-red-500/20 text-red-700 border-red-500/30 dark:text-red-400',
};

function TrafficCard({ road, status, time, imageId }: (typeof trafficData)[0]) {
  const image = PlaceHolderImages.find((img) => img.id === imageId);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="p-0">
        {image ? (
          <div className="relative h-32 w-full">
            <Image
              src={image.imageUrl}
              alt={image.description}
              data-ai-hint={image.imageHint}
              fill
              className="object-cover"
            />
          </div>
        ) : (
          <div className="flex h-32 w-full items-center justify-center bg-muted">
            <WifiOff className="h-8 w-8 text-muted-foreground" />
          </div>
        )}
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
            <div>
                <CardTitle className="flex items-center gap-2 font-headline">{road}</CardTitle>
                <CardDescription className="flex items-center gap-2 pt-1">
                    <Clock className="h-3.5 w-3.5" />
                    Updated {time}
                </CardDescription>
            </div>
            <Badge variant="outline" className={cn('font-bold', statusStyles[status])}>
                {status}
            </Badge>
        </div>
      </CardContent>
    </Card>
  );
}

export default function TrafficPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">
          Real-Time Traffic Updates
        </h1>
        <p className="text-lg text-muted-foreground">
          Live traffic conditions for major roads in Cebu.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {trafficData.map((data) => (
          <TrafficCard key={data.road} {...data} />
        ))}
      </div>
    </div>
  );
}
