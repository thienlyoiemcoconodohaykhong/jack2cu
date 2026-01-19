import { notFound } from "next/navigation";
import Image from "next/image";
import { getBookById, getPlaceholderImage, getCategoryById } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Download, BookOpenCheck } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export async function generateMetadata({ params }: { params: { id: string } }) {
  const book = getBookById(params.id);
  if (!book) {
    return {
      title: "Book Not Found",
    };
  }
  return {
    title: `${book.title} by ${book.author} | DiscoverHub`,
    description: book.shortDescription,
  };
}

export default function BookPage({ params }: { params: { id: string } }) {
  const book = getBookById(params.id);

  if (!book) {
    notFound();
  }

  const category = getCategoryById(book.categoryId);
  const placeholder = getPlaceholderImage(book.coverImageId);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Book Cover */}
        <div className="md:col-span-4 lg:col-span-3">
          <Card className="overflow-hidden shadow-lg">
            <div className="aspect-[3/4] relative">
              {placeholder && (
                <Image
                  src={placeholder.imageUrl}
                  alt={`Cover of ${book.title}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 80vw, 30vw"
                  priority
                  data-ai-hint={placeholder.imageHint}
                />
              )}
            </div>
          </Card>
        </div>

        {/* Right Column: Book Details */}
        <div className="md:col-span-8 lg:col-span-9">
          <div className="flex flex-col h-full">
            <div>
              <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-2">{book.title}</h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground mb-4">
                <p className="text-xl font-medium text-foreground/90">by {book.author}</p>
                {category && <Badge variant="secondary">{category.name}</Badge>}
              </div>
              <p className="text-base md:text-lg text-foreground/90 mb-8">{book.description}</p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                 <Button size="lg">
                    <BookOpenCheck className="mr-2 h-5 w-5" />
                    Read Online
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <a href="#" download>
                        <Download className="mr-2 h-5 w-5" />
                        Download
                    </a>
                </Button>
              </div>
            </div>
            
            <div className="flex-grow">
              <Tabs defaultValue="read-online" className="w-full">
                <TabsList className="grid w-full grid-cols-1 max-w-xs">
                  <TabsTrigger value="read-online">Read Online</TabsTrigger>
                </TabsList>
                <TabsContent value="read-online">
                  <Card>
                    <CardContent className="p-6">
                        <div className="prose prose-lg max-w-none text-foreground max-h-[60vh] overflow-y-auto pr-4">
                            <h2 className="font-headline text-2xl mb-4 text-primary">{book.title}</h2>
                            <p>{book.content}</p>
                        </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
