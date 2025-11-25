import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Cloud, CloudRain, Sun, Cloudy } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

type WeatherStatus = 'Sunny' | 'Partly Cloudy' | 'Rainy';

const weatherData: { day: string; temp: string; status: WeatherStatus; imageId: string; icon: LucideIcon }[] = [
  { day: 'Today', temp: '32°C', status: 'Sunny', imageId: 'weather-sunny', icon: Sun },
  { day: 'Tomorrow', temp: '30°C', status: 'Partly Cloudy', imageId: 'weather-partly-cloudy', icon: Cloudy },
  { day: 'Friday', temp: '28°C', status: 'Rainy', imageId: 'weather-rainy', icon: CloudRain },
];

const statusStyles: Record<WeatherStatus, string> = {
  Sunny: 'text-yellow-500',
  'Partly Cloudy': 'text-gray-500',
  Rainy: 'text-blue-500',
};

function WeatherCard({ day, temp, status, imageId, icon: Icon }: (typeof weatherData)[0]) {
  const image = PlaceHolderImages.find((img) => img.id === imageId);
  return (
    <Card className="overflow-hidden">
       <CardHeader className="p-0">
        {image ? (
          <div className="relative h-40 w-full">
            <Image
              src={image.imageUrl}
              alt={image.description}
              data-ai-hint={image.imageHint}
              fill
              className="object-cover"
            />
          </div>
        ) : (
          <div className="flex h-40 w-full items-center justify-center bg-muted">
            <Cloud className="h-10 w-10 text-muted-foreground" />
          </div>
        )}
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
            <div>
                <CardTitle className="font-headline">{day}</CardTitle>
                <CardDescription className="text-2xl font-bold">{temp}</CardDescription>
            </div>
            <div className="flex flex-col items-center">
                <Icon className={cn("h-10 w-10", statusStyles[status])} />
                <span className="text-sm text-muted-foreground">{status}</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function WeatherPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">
          Local Weather Forecast
        </h1>
        <p className="text-lg text-muted-foreground">
          Up-to-date weather conditions to help you plan your activities in Cebu.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {weatherData.map((data) => (
          <WeatherCard key={data.day} {...data} />
        ))}
      </div>
    </div>
  );
}
