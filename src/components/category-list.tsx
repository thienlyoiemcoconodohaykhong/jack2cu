import Link from 'next/link';
import { categories } from '@/lib/data';
import { Card, CardTitle } from '@/components/ui/card';

export function CategoryList() {
  return (
    <section className="py-12 md:py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-headline font-bold text-primary mb-8 text-center">
          Khám phá các danh mục
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 md:gap-6">
          {categories.map((category) => (
            <Link href={`/category/${category.slug}`} key={category.id} className="group block">
              <Card className="flex flex-col items-center justify-center p-4 h-full text-center transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 bg-card/50 hover:bg-card">
                <category.icon className="w-8 h-8 mb-3 text-accent transition-transform group-hover:scale-110" />
                <CardTitle className="font-headline text-base leading-tight group-hover:text-accent transition-colors">
                  {category.name}
                </CardTitle>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
