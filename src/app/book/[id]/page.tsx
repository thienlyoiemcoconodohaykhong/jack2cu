import { notFound } from "next/navigation";
import Image from "next/image";
import { getBookById, getPlaceholderImage } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Download, BookOpenCheck } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CategoryList } from "@/components/category-list";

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

  const placeholder = getPlaceholderImage(book.coverImageId);

  return (
    <>
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8">
            <Card className="overflow-hidden shadow-lg max-w-sm mx-auto">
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

          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-2">{book.title}</h1>
          <div className="flex items-baseline justify-center gap-x-3 text-muted-foreground mb-4">
            <p className="text-xl font-medium">by {book.author}</p>
            <span className="text-lg">&middot;</span>
            <p className="text-xl">{book.publicationYear}</p>
          </div>
          <p className="text-base md:text-lg text-foreground/90 mb-6">{book.description}</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
        
        <Separator className="my-12" />

        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="read-online" className="w-full">
            <TabsList className="grid w-full grid-cols-1 max-w-xs mx-auto">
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

      <CategoryList />
    </>
  );
}
