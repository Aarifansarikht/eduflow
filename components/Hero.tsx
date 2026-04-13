'use client';

import { Search, Star, PlayCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'motion/react';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              New courses just added
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight text-secondary mb-6 leading-[1.1]">
              Learning that <br />
              <span className="text-primary">gets you</span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Skills for your present (and your future). Get started with us today. Join 62M+ learners and master new skills.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
              <div className="relative w-full sm:w-auto flex-1 max-w-md group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                <Input 
                  placeholder="What do you want to learn?" 
                  className="h-14 pl-12 pr-4 border-2 border-slate-100 focus-visible:ring-primary focus-visible:border-primary text-lg"
                />
              </div>
              <Button size="lg" className="h-14 px-8 bg-secondary hover:bg-secondary/90 text-white font-bold text-lg w-full sm:w-auto">
                Explore Courses
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                      <Image 
                        src={`https://picsum.photos/seed/user${i}/100/100`} 
                        alt="User" 
                        width={40} 
                        height={40}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-xs font-medium text-slate-500">Trusted by 62M+ students</p>
                </div>
              </div>
              
              <div className="h-10 w-px bg-slate-200 hidden sm:block"></div>
              
              <div className="flex items-center gap-2 text-slate-600 font-medium">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>Certified Instructors</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 overflow-hidden shadow-2xl border-8 border-white">
              <Image 
                src="https://picsum.photos/seed/learning/800/600" 
                alt="Student learning" 
                width={800} 
                height={600}
                className="object-cover"
                priority
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent"></div>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white flex items-center justify-center shadow-xl group"
              >
                <PlayCircle className="w-12 h-12 text-primary group-hover:text-primary/80 transition-colors" />
              </motion.button>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10"></div>
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-1/4 bg-white p-4 shadow-xl border border-slate-100 z-20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-secondary">Course Completed</p>
                  <p className="text-xs text-slate-500">UI/UX Design Masterclass</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -left-8 bottom-1/4 bg-white p-4 shadow-xl border border-slate-100 z-20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 border-2 border-white overflow-hidden">
                      <Image src={`https://picsum.photos/seed/u${i}/64/64`} alt="User" width={32} height={32} referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <p className="text-sm font-bold text-secondary">+12k Students</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
