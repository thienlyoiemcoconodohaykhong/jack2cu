import { notFound } from "next/navigation";
import Image from "next/image";
import { getBookById, getPlaceholderImage } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Download, BookOpenCheck } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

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
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-3 gap-8 md:gap-12">
        <div className="md:col-span-1">
          <Card className="overflow-hidden shadow-lg">
            <div className="aspect-[3/4] relative">
              {placeholder && (
                <Image
                  src={placeholder.imageUrl}
                  alt={`Cover of ${book.title}`}
                  fill
                  className="object-cover"
                  sizes="100vw, (min-width: 768px) 33vw"
                  priority
                  data-ai-hint={placeholder.imageHint}
                />
              )}
            </div>
          </Card>
        </div>

        <div className="md:col-span-2">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-2">{book.title}</h1>
          <div className="flex items-baseline gap-x-3 text-muted-foreground mb-4">
            <p className="text-xl font-medium">by {book.author}</p>
            <span className="text-lg">&middot;</span>
            <p className="text-xl">{book.publicationYear}</p>
          </div>

          <p className="text-base md:text-lg text-foreground/90 mb-6">{book.description}</p>
          
          <div className="flex flex-col sm:flex-row gap-4">
             <Button size="lg" asChild>
                <a href="#" download>
                    <Download className="mr-2 h-5 w-5" />
                    Download
                </a>
            </Button>
            <Button size="lg" variant="outline">
                <BookOpenCheck className="mr-2 h-5 w-5" />
                Add to My Library
            </Button>
          </div>
          
        </div>
      </div>
      
      <Separator className="my-12" />

      <Tabs defaultValue="read-online" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="read-online">Read Online</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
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
        <TabsContent value="details">
            <Card>
                <CardContent className="p-6 space-y-2">
                    <h3 className="font-headline text-2xl text-primary">Book Details</h3>
                    <p><strong>Title:</strong> {book.title}</p>
                    <p><strong>Author:</strong> {book.author}</p>
                    <p><strong>Publication Year:</strong> {book.publicationYear}</p>
                    <p><strong>Category ID:</strong> {book.categoryId}</p>
                    <p><strong>Description:</strong> {book.description}</p>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>

    </div>
  );
}
