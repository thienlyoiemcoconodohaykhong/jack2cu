import { BookCard } from "@/components/book-card";
import { books } from "@/lib/data";
import { CategoryList } from "@/components/category-list";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const featuredBooks = books.slice(0, 10);

  return (
    <>
      <section className="container mx-auto px-4 py-12 md:py-16 text-center">
        <h1 className="text-3xl font-headline font-bold text-primary mb-4">
          Welcome to DiscoverHub
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Reading books is a journey to expand knowledge and nurture thinking. Discover your next favorite book with us.
        </p>
      </section>

      <CategoryList />

      <Separator />

      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="mb-8 text-center">
            <h2 className="text-3xl font-headline font-bold text-primary">
                Featured Books
            </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </>
  );
}
