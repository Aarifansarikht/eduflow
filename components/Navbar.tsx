'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu, X, BookOpen, Search, ShoppingCart, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { motion } from 'motion/react';

import { useCart } from '@/context/CartContext';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { ChevronDown } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const { totalItems } = useCart();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-sm py-2' : 'bg-white py-3'
      }`}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center gap-4 lg:gap-8">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="bg-primary p-1.5">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-display tracking-tight text-secondary">EduFlow</span>
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger 
              render={
                <button className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-primary transition-colors">
                  Categories
                  <ChevronDown className="w-4 h-4" />
                </button>
              }
            />
            <DropdownMenuContent align="start" className="w-56 bg-white border-slate-200">
              <DropdownMenuItem className="font-bold text-slate-900">Development</DropdownMenuItem>
              <DropdownMenuItem className="pl-6 text-slate-600 hover:text-primary">
                <Link href="/courses/programming" className="w-full">Programming Languages</Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="pl-6 text-slate-600 hover:text-primary">Web Development</DropdownMenuItem>
              <DropdownMenuItem className="pl-6 text-slate-600 hover:text-primary">Mobile Apps</DropdownMenuItem>
              <DropdownMenuItem className="font-bold text-slate-900 mt-2">Design</DropdownMenuItem>
              <DropdownMenuItem className="pl-6 text-slate-600 hover:text-primary">UI/UX Design</DropdownMenuItem>
              <DropdownMenuItem className="pl-6 text-slate-600 hover:text-primary">Graphic Design</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl relative group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
            </div>
            <Input 
              placeholder="Search for anything" 
              className="w-full pl-10 bg-slate-50 border-slate-200 focus-visible:ring-primary h-10"
            />
          </div>

          <div className="hidden lg:flex items-center gap-6 shrink-0">
            <Link href="#" className="text-sm font-medium text-slate-700 hover:text-primary transition-colors">
              EduFlow Business
            </Link>
            <Link href="#" className="text-sm font-medium text-slate-700 hover:text-primary transition-colors">
              Teach on EduFlow
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:gap-4 ml-auto">
            <Link href="/cart" className="relative">
              <Button variant="ghost" size="icon" className="text-slate-700">
                <ShoppingCart className="w-5 h-5" />
              </Button>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            
            <div className="hidden sm:flex items-center gap-2">
              <Link href="/login">
                <Button variant="outline" className="border-secondary text-secondary font-bold h-10 px-5">
                  Log in
                </Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-secondary hover:bg-secondary/90 text-white font-bold h-10 px-5">
                  Sign up
                </Button>
              </Link>
            </div>

            <Button variant="outline" size="icon" className="border-secondary hidden sm:flex">
              <Globe className="w-5 h-5" />
            </Button>

            {/* Mobile Menu */}
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger 
                  render={
                    <Button variant="ghost" size="icon">
                      <Menu className="w-6 h-6" />
                    </Button>
                  }
                />
                <SheetContent side="right" className="w-[300px]">
                  <div className="flex flex-col gap-6 mt-10">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Search" className="pl-10" />
                    </div>
                    <Link href="#" className="text-lg font-medium">Categories</Link>
                    <Link href="#" className="text-lg font-medium">EduFlow Business</Link>
                    <Link href="#" className="text-lg font-medium">Teach on EduFlow</Link>
                    <div className="flex flex-col gap-3 pt-6 border-t">
                      <Link href="/login">
                        <Button variant="outline" className="w-full">Log in</Button>
                      </Link>
                      <Link href="/signup">
                        <Button className="w-full">Sign up</Button>
                      </Link>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>
      </div>
    </motion.header>
  );
}
