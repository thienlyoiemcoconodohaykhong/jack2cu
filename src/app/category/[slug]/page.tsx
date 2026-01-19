import { notFound } from "next/navigation";
import { getBooksByCategorySlug } from "@/lib/data";
import { BookCard } from "@/components/book-card";
import { CategoryList } from "@/components/category-list";
import { Separator } from "@/components/ui/separator";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { category } = getBooksByCategorySlug(params.slug);
  if (!category) {
    return {
      title: "Category Not Found",
    };
  }
  return {
    title: `${category.name} | DiscoverHub`,
    description: `Browse books in the ${category.name} category.`,
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const { category, books } = getBooksByCategorySlug(params.slug);

  if (!category) {
    notFound();
  }

  return (
    <>
      <div className="container mx-auto px-4 py-8 md:py-12">
        <section>
          <h1 className="text-4xl font-headline font-bold text-primary mb-2 flex items-center justify-center gap-3">
              <category.icon className="w-8 h-8 text-accent"/>
              {category.name}
          </h1>
          <p className="text-lg text-muted-foreground mb-8 text-center">
              Explore our collection of books in the {category.name.toLowerCase()} category.
          </p>

          {books.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
              {books.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <p className="text-center">No books found in this category yet.</p>
          )}
        </section>
      </div>
      <Separator className="my-12" />
      <CategoryList activeCategorySlug={params.slug} />
    </>
  );
}
