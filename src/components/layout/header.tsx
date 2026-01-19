"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useState } from "react";

import { categories, moreCategory } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "../theme-toggle";

const mainNav = [...categories];
const moreNav = moreCategory;

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavLink = ({ href, children, className }: { href: string, children: React.ReactNode, className?: string }) => {
    const isActive = pathname === href || pathname.startsWith(`${href}/`);
    return (
      <Link
        href={href}
        className={cn(
          "transition-colors text-foreground/80 hover:text-foreground pb-1 border-b-2",
          isActive ? "border-primary" : "border-transparent",
          className
        )}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        {children}
      </Link>
    );
  };

  const desktopNav = (
    <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
      {mainNav.map((item) => (
        <NavLink key={item.slug} href={`/category/${item.slug}`}>
          {item.name}
        </NavLink>
      ))}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="flex items-center gap-1 text-foreground/80 hover:text-foreground">
            {moreNav.name}
            <moreNav.icon className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem asChild>
            <Link href="#">More coming soon!</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  );
  
  const mobileNav = (
    <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <div className="p-4">
            <Logo />
            <nav className="mt-8 flex flex-col gap-6 text-lg font-medium">
              {mainNav.map((item) => (
                  <NavLink key={item.slug} href={`/category/${item.slug}`}>
                      {item.name}
                  </NavLink>
              ))}
               <NavLink href="#">{moreNav.name}</NavLink>
            </nav>
        </div>
      </SheetContent>
    </Sheet>
  );


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex flex-col items-center gap-4 py-3">
          <div className="relative w-full">
              <div className="flex justify-center">
                  <Logo />
              </div>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-0">
                  <ThemeToggle />
                  {mobileNav}
              </div>
          </div>
          {desktopNav}
      </div>
    </header>
  );
}
