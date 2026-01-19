"use client";

import { Logo } from "@/components/logo";
import { ThemeToggle } from "../theme-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="flex-1">
          <Logo />
        </div>
        <div className="flex flex-1 justify-end items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Register</Link>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
