'use client';

import * as React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { courses } from '@/lib/courses-data';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, Globe, Award, PlayCircle, CheckCircle2, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'motion/react';

import { useCart } from '@/context/CartContext';

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const courseId = params.id as string;
  const course = courses.find((c) => c.id === courseId);

  const [expandedSections, setExpandedSections] = React.useState<number[]>([0]);

  const toggleSection = (index: number) => {
    setExpandedSections((prev) => 
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Course not found</h1>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-secondary text-white pt-32 pb-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-accent font-bold mb-4">
                <span>Development</span>
                <span className="text-slate-500">{'>'}</span>
                <span>Programming Languages</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                {course.title}
              </h1>
              
              <p className="text-lg text-slate-300 mb-6 max-w-2xl">
                {course.description}
              </p>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                {course.bestseller && (
                  <Badge className="bg-accent text-accent-foreground font-bold">Bestseller</Badge>
                )}
                <div className="flex items-center gap-1">
                  <span className="text-accent font-bold">{course.rating}</span>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className={`w-4 h-4 ${i <= Math.floor(course.rating) ? 'fill-accent text-accent' : 'text-slate-600'}`} />
                    ))}
                  </div>
                  <span className="text-primary-foreground underline">({course.reviews} ratings)</span>
                </div>
                <span className="text-slate-300">150,230 students</span>
              </div>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300 mb-6">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Last updated 05/2024</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <span>English</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 overflow-hidden">
                  <Image src={course.instructorImage} alt={course.instructor} fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="text-sm font-bold">Created by <span className="text-accent underline cursor-pointer">{course.instructor}</span></p>
                </div>
              </div>
            </div>
            
            {/* Sidebar Card */}
            <div className="lg:w-[350px] shrink-0">
              <div className="bg-white text-secondary border border-slate-200 shadow-xl sticky top-24">
                <div className="relative aspect-video group cursor-pointer">
                  <Image 
                    src={course.image} 
                    alt={course.title} 
                    fill 
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="w-16 h-16 text-white" />
                  </div>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white font-bold text-sm">
                    Preview this course
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl font-bold">{course.price}</span>
                    <span className="text-slate-400 line-through">{course.oldPrice}</span>
                    <span className="text-sm font-medium">75% off</span>
                  </div>
                  
                  <div className="flex flex-col gap-3 mb-6">
                    <Button 
                      className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold text-lg"
                      onClick={() => {
                        addToCart(course);
                        router.push('/cart');
                      }}
                    >
                      Enroll Now
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full h-12 border-secondary font-bold"
                      onClick={() => addToCart(course)}
                    >
                      Add to cart
                    </Button>
                  </div>
                  
                  <p className="text-center text-xs text-slate-500 mb-6">30-Day Money-Back Guarantee</p>
                  
                  <div className="space-y-3">
                    <p className="font-bold text-sm">This course includes:</p>
                    <ul className="space-y-2 text-sm text-slate-600">
                      <li className="flex items-center gap-3">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration} on-demand video</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <Award className="w-4 h-4" />
                        <span>Certificate of completion</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Full lifetime access</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Content Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="lg:w-[calc(100%-400px)]">
            <div className="border border-slate-200 p-8 mb-12">
              <h2 className="text-2xl font-bold mb-6">What you&apos;ll learn</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  'Master the fundamental concepts of the language',
                  'Build real-world projects from scratch',
                  'Understand advanced memory management',
                  'Learn industry best practices and design patterns',
                  'Prepare for technical coding interviews',
                  'Develop a deep understanding of data structures'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Requirements Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Requirements</h2>
              <ul className="space-y-2 list-disc pl-5 text-slate-700">
                {course.requirements.map((req, i) => (
                  <li key={i} className="text-sm">{req}</li>
                ))}
              </ul>
            </div>
            
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Course content</h2>
              <div className="flex items-center justify-between mb-4 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <span>{course.curriculum.length} sections</span>
                  <span>•</span>
                  <span>{course.lessons} lectures</span>
                  <span>•</span>
                  <span>{course.duration} total length</span>
                </div>
                <button 
                  className="text-primary font-bold hover:underline"
                  onClick={() => {
                    if (expandedSections.length === course.curriculum.length) {
                      setExpandedSections([]);
                    } else {
                      setExpandedSections(course.curriculum.map((_, i) => i));
                    }
                  }}
                >
                  {expandedSections.length === course.curriculum.length ? 'Collapse all sections' : 'Expand all sections'}
                </button>
              </div>
              <div className="border border-slate-200">
                {course.curriculum.map((section, i) => (
                  <div key={i} className="border-b border-slate-200 last:border-0">
                    <div 
                      className="flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors"
                      onClick={() => toggleSection(i)}
                    >
                      <div className="flex items-center gap-3">
                        <motion.div
                          animate={{ rotate: expandedSections.includes(i) ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        </motion.div>
                        <span className="font-bold text-sm">{section.title}</span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span>{section.lessons.length} lectures</span>
                        <span>{section.duration}</span>
                      </div>
                    </div>
                    
                    {expandedSections.includes(i) && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-white"
                      >
                        {section.lessons.map((lesson, j) => (
                          <div key={j} className="flex items-center justify-between py-3 px-4 hover:bg-slate-50 transition-colors border-t border-slate-100 first:border-0">
                            <div className="flex items-center gap-3">
                              <PlayCircle className="w-4 h-4 text-slate-400" />
                              <span className="text-sm text-slate-700">{lesson.title}</span>
                            </div>
                            <div className="flex items-center gap-6">
                              {lesson.isPreview && (
                                <button className="text-primary text-xs font-bold underline hover:text-primary/80">
                                  Preview
                                </button>
                              )}
                              <span className="text-xs text-slate-500">{lesson.duration}</span>
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Description Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Description</h2>
              <div className="text-sm text-slate-700 space-y-4 leading-relaxed">
                <p>
                  This is the most comprehensive, yet straight-forward, course for the {course.title} on Udemy! Whether you have never programmed before, already know basic syntax, or want to learn about the advanced features of the language, this course is for you!
                </p>
                <p>
                  With over 100 lectures and more than 20 hours of video this comprehensive course leaves no stone unturned! This course includes quizzes, tests, and homework assignments as well as 3 major projects to create a Python project portfolio!
                </p>
                <p>
                  We will start by helping you get {course.title} installed on your computer, regardless of your operating system, whether its Linux, MacOS, or Windows, we&apos;ve got you covered!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
