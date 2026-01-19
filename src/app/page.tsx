import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookCard } from "@/components/book-card";
import { books } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import { CategoryList } from "@/components/category-list";

export default function Home() {
  const featuredBooks = books.slice(0, 5);

  return (
    <>
      <div className="container mx-auto px-4 py-8 md:py-12">
        <section className="text-center py-12 md:py-20">
          <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary mb-4">
            Open a Book, Open Your World.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            DiscoverHub is your personal library, a gateway to countless stories, endless knowledge, and boundless inspiration. Explore our curated collections and find your next great read.
          </p>
          <Button asChild size="lg">
            <Link href="/category/trinh-tham-hinh-su">
              Explore Categories <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </section>

        <section>
          <h2 className="text-3xl font-headline font-bold text-primary mb-6">Featured Books</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      </div>
      <CategoryList />
    </>
  );
}
