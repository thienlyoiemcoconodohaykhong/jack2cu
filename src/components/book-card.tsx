import Link from "next/link";
import Image from "next/image";
import { type Book, getPlaceholderImage } from "@/lib/data";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface BookCardProps {
  book: Book;
  className?: string;
}

export function BookCard({ book, className }: BookCardProps) {
  const placeholder = getPlaceholderImage(book.coverImageId);

  return (
    <Link href={`/book/${book.id}`} className="block group rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
      <Card className={cn("h-full flex flex-col overflow-hidden transition-all duration-200 ease-in-out hover:shadow-xl hover:-translate-y-1 hover:scale-105 active:scale-100", className)}>
        <CardContent className="p-0">
          <div className="aspect-[3/4] relative">
            {placeholder && (
              <Image
                src={placeholder.imageUrl}
                alt={`Cover of ${book.title}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                data-ai-hint={placeholder.imageHint}
              />
            )}
          </div>
        </CardContent>
        <CardHeader className="p-4 flex-grow">
          <CardTitle className="font-headline text-lg leading-tight group-hover:text-accent transition-colors">
            {book.title}
          </CardTitle>
        </CardHeader>
        <CardFooter className="p-4 pt-0">
          <p className="text-sm text-muted-foreground">{book.author}</p>
        </CardFooter>
      </Card>
    </Link>
  );
}
