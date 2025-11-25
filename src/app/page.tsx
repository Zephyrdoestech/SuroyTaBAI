import BudgetRecommender from './budget-recommender';

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">
          Budget-Based Recommendations
        </h1>
        <p className="text-lg text-muted-foreground">
          Let our AI assistant craft the perfect Cebu experience based on your budget and interests.
        </p>
      </header>
      <BudgetRecommender />
    </div>
  );
}
