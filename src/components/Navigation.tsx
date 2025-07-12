import { Moon, Sun, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";

import logo from "@/assets/logo.png";

export function Navigation() {

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border/40">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img src={logo} alt="logo" className="w-10 h-10" />
          <span className="font-bold text-lg text-foreground">Masjid Times</span>
        </div>

        {/* Desktop Menu */}
        <NavigationMenu>
          <NavigationMenuList className="hidden md:flex">
            <NavigationMenuItem>
              <NavigationMenuLink href="/" className="px-4 py-2 font-medium hover:underline">
                Home
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="/about" className="px-4 py-2 font-medium hover:underline">
                About
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="/prayer-times" className="px-4 py-2 font-medium hover:underline">
                Prayer Times
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="/contact" className="px-4 py-2 font-medium hover:underline">
                Contact
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Mobile: Hamburger Menu */}
        <div className="flex items-center md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="p-0 w-64">
              <div className="flex flex-col h-full p-6">
                <div className="flex items-center mb-8 space-x-2">
                  <img src={logo} alt="logo" className="w-8 h-8" />
                  <span className="font-bold text-lg">Masjid Times</span>
                </div>
                <nav className="flex flex-col gap-4">
                  <a href="/" className="font-medium text-base hover:underline">
                    Home
                  </a>
                  <a href="/about" className="font-medium text-base hover:underline">
                    About
                  </a>
                  <a href="/prayer-times" className="font-medium text-base hover:underline">
                    Prayer Times
                  </a>
                  <a href="/contact" className="font-medium text-base hover:underline">
                    Contact
                  </a>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
