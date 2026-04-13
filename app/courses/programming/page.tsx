'use client';

import * as React from 'react';
import { courses } from '@/lib/courses-data';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';

export default function ProgrammingCoursesPage() {
  const { addToCart } = useCart();
  const programmingCourses = courses.filter(c => c.category === 'Development');

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-slate-900 text-white pt-32 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Programming Languages Courses</h1>
          <p className="text-xl text-slate-400 max-w-2xl">
            Master the most in-demand programming languages from scratch. From C and C++ to Python and JavaScript.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Filters Sidebar (Mock) */}
          <div className="lg:w-64 shrink-0 hidden lg:block">
            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-lg mb-4">Ratings</h3>
                <div className="space-y-2">
                  {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                    <label key={rating} className="flex items-center gap-2 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 border-slate-300" />
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-medium">{rating} & up</span>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <Star key={i} className={`w-3 h-3 ${i <= Math.floor(rating) ? 'fill-orange-400 text-orange-400' : 'text-slate-300'}`} />
                          ))}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4">Level</h3>
                <div className="space-y-2">
                  {['Beginner', 'Intermediate', 'Expert', 'All Levels'].map((level) => (
                    <label key={level} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 border-slate-300" />
                      <span className="text-sm">{level}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Course List */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <p className="font-bold text-slate-700">{programmingCourses.length} results</p>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">Sort by:</span>
                <select className="border border-slate-200 p-2 text-sm font-medium">
                  <option>Most Relevant</option>
                  <option>Most Reviewed</option>
                  <option>Highest Rated</option>
                  <option>Newest</option>
                </select>
              </div>
            </div>

            <div className="space-y-8">
              {programmingCourses.map((course, index) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  key={course.id} 
                  className="flex flex-col md:flex-row gap-6 pb-8 border-b border-slate-100 group"
                >
                  <Link href={`/course/${course.id}`} className="relative w-full md:w-64 aspect-video shrink-0 overflow-hidden">
                    <Image 
                      src={course.image} 
                      alt={course.title} 
                      fill 
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </Link>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <Link href={`/course/${course.id}`}>
                          <h3 className="font-bold text-lg hover:text-primary transition-colors line-clamp-2">
                            {course.title}
                          </h3>
                        </Link>
                        <div className="text-right">
                          <p className="text-xl font-bold text-secondary">{course.price}</p>
                          <p className="text-sm text-slate-400 line-through">{course.oldPrice}</p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 mt-1 line-clamp-2">{course.description}</p>
                      <p className="text-xs text-slate-500 mt-2">By {course.instructor}</p>
                      
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-sm font-bold text-orange-700">{course.rating}</span>
                        <div className="flex items-center">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <Star key={i} className={`w-3 h-3 ${i <= Math.floor(course.rating) ? 'fill-orange-400 text-orange-400' : 'text-slate-300'}`} />
                          ))}
                        </div>
                        <span className="text-xs text-slate-400">({course.reviews})</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex gap-4 text-xs text-slate-500">
                        <span>{course.duration}</span>
                        <span>{course.lessons} lessons</span>
                        <span>Beginner</span>
                      </div>
                      <Button 
                        onClick={() => addToCart(course)}
                        size="sm" 
                        className="bg-primary hover:bg-primary/90 text-white font-bold"
                      >
                        Add to cart
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
