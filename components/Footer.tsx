'use client';

import Link from 'next/link';
import { BookOpen, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="bg-secondary text-slate-300 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="bg-primary p-1.5">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-display tracking-tight text-white">EduFlow</span>
            </Link>
            <p className="mb-8 leading-relaxed max-w-sm">
              EduFlow is the leading global marketplace for learning and instruction. 
              We empower learners worldwide with premium courses and expert-led instruction.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">EduFlow Business</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">Teach on EduFlow</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Get the app</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">About us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Contact us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Help and Support</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Affiliate</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Investors</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">Terms</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Privacy policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Cookie settings</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Sitemap</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Accessibility statement</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary p-1">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">EduFlow</span>
            </Link>
            <p className="text-xs">© 2024 EduFlow, Inc.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="outline" className="rounded-none border-white/20 text-white hover:bg-white/10 h-10 px-4">
              <Globe className="w-4 h-4 mr-2" />
              English
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
