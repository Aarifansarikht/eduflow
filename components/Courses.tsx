'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Star, Clock, BookOpen, ArrowRight, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { courses } from '@/lib/courses-data';

export function Courses() {
  const { addToCart } = useCart();

  return (
    <section id="courses" className="py-24 bg-slate-50/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-primary font-bold mb-4">
              <TrendingUp className="w-5 h-5" />
              <span className="uppercase tracking-wider text-sm">Top Courses</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-secondary mb-4">
              A broad selection of courses
            </h2>
            <p className="text-lg text-slate-600">
              Choose from over 210,000 online video courses with new additions published every month.
            </p>
          </div>
          <Button variant="outline" className="border-secondary text-secondary font-bold h-12 px-8 group">
            View All Courses
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all group cursor-pointer flex flex-col"
            >
              <Link href={`/course/${course.id}`} className="flex-1">
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {course.bestseller && (
                      <Badge className="bg-accent text-accent-foreground hover:bg-accent border-none font-bold text-[10px] py-0 px-2">
                        Bestseller
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-base font-bold text-secondary mb-1 line-clamp-2 group-hover:text-primary transition-colors h-12">
                    {course.title}
                  </h3>
                  
                  <p className="text-xs text-slate-500 mb-2">{course.instructor}</p>

                  <div className="flex items-center gap-1 mb-2">
                    <span className="text-sm font-bold text-orange-700">{course.rating}</span>
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className={`w-3 h-3 ${i <= Math.floor(course.rating) ? 'fill-orange-400 text-orange-400' : 'text-slate-300'}`} />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-400">({course.reviews})</span>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-lg font-bold text-secondary">{course.price}</span>
                    <span className="text-xs text-slate-400 line-through">{course.oldPrice}</span>
                  </div>
                </div>
              </Link>
              <div className="p-4 pt-0">
                <Button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    addToCart(course);
                  }}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold text-sm h-10"
                >
                  Add to cart
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
