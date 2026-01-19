import Link from 'next/link';
import { categories } from '@/lib/data';
import { Card, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export function CategoryList({ activeCategorySlug }: { activeCategorySlug?: string }) {
  return (
    <section className="bg-muted/50">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="mb-8 text-center">
            <h2 className="text-3xl font-headline font-bold text-primary">
            Khám phá các danh mục
            </h2>
            <p className="text-lg text-muted-foreground mt-2">
                Find your next great read from our curated categories.
            </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 md:gap-6">
          {categories.map((category) => {
            const isActive = category.slug === activeCategorySlug;
            return (
              <Link href={`/category/${category.slug}`} key={category.id} className="group block rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <Card className={cn(
                  "flex flex-col items-center justify-center p-4 h-full text-center transition-all duration-200 ease-in-out",
                  "bg-card/50",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "hover:bg-card hover:shadow-xl hover:-translate-y-1 hover:scale-105 active:scale-100"
                )}>
                  <category.icon className={cn(
                    "w-8 h-8 mb-3 transition-colors",
                    isActive ? "text-primary-foreground" : "text-accent group-hover:text-accent",
                  )} />
                  <CardTitle className={cn(
                    "font-headline text-base leading-tight transition-colors",
                    isActive ? "text-primary-foreground" : "group-hover:text-accent",
                  )}>
                    {category.name}
                  </CardTitle>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
