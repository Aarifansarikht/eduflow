'use client';

import * as React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { courses } from '@/lib/courses-data';
import { Button } from '@/components/ui/button';
import { 
  PlayCircle, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronDown,
  MessageSquare, 
  FileText, 
  Search,
  Menu,
  X,
  Play
} from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';

export default function LearningPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  const course = courses.find((c) => c.id === courseId);
  
  const [activeLesson, setActiveLesson] = React.useState({ section: 0, lesson: 0 });
  const [expandedSections, setExpandedSections] = React.useState<number[]>([0]);
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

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
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="h-14 bg-secondary text-white flex items-center justify-between px-4 shrink-0 z-50">
        <div className="flex items-center gap-4">
          <Link href={`/course/${course.id}`} className="hover:text-slate-300 transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="h-6 w-px bg-slate-700 hidden sm:block"></div>
          <h1 className="text-sm font-bold truncate max-w-[200px] sm:max-w-md">
            {course.title}
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2">
            <div className="w-32 h-2 bg-slate-700">
              <div className="w-1/4 h-full bg-primary"></div>
            </div>
            <span className="text-xs font-medium">25% complete</span>
          </div>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
            <MessageSquare className="w-4 h-4 mr-2" />
            Q&A
          </Button>
        </div>
      </header>
      
      <div className="flex-1 flex overflow-hidden">
        {/* Main Content (Video Player) */}
        <div className="flex-1 flex flex-col bg-black relative overflow-y-auto">
          <div className="aspect-video w-full bg-slate-900 flex items-center justify-center relative group">
            <div className="absolute inset-0 flex items-center justify-center">
              <PlayCircle className="w-20 h-20 text-white/50 group-hover:text-white transition-all cursor-pointer" />
            </div>
            {/* Mock Video Controls */}
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/80 to-transparent flex items-center px-4 gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <Play className="w-5 h-5 text-white fill-white" />
              <div className="flex-1 h-1 bg-slate-600 relative">
                <div className="absolute top-0 left-0 h-full w-1/3 bg-primary"></div>
              </div>
              <span className="text-xs text-white">10:24 / 45:00</span>
            </div>
          </div>
          
          <div className="bg-white p-8 flex-1">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-8 border-b border-slate-200 pb-4">
                <div className="flex gap-8">
                  <button className="text-sm font-bold border-b-2 border-secondary pb-4">Overview</button>
                  <button className="text-sm font-bold text-slate-500 hover:text-secondary pb-4 transition-colors">Q&A</button>
                  <button className="text-sm font-bold text-slate-500 hover:text-secondary pb-4 transition-colors">Notes</button>
                  <button className="text-sm font-bold text-slate-500 hover:text-secondary pb-4 transition-colors">Announcements</button>
                </div>
              </div>
              
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">About this course</h2>
                <p className="text-slate-600 leading-relaxed">
                  {course.description}
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-slate-100">
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">Skill level</p>
                    <p className="text-sm font-bold">Beginner Level</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">Students</p>
                    <p className="text-sm font-bold">150,230</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">Languages</p>
                    <p className="text-sm font-bold">English</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">Captions</p>
                    <p className="text-sm font-bold">Yes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Sidebar (Curriculum) */}
        <AnimatePresence initial={false}>
          {sidebarOpen && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 400, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="border-l border-slate-200 bg-white flex flex-col overflow-hidden"
            >
              <div className="h-12 border-b border-slate-200 flex items-center justify-between px-4 shrink-0">
                <span className="font-bold text-sm">Course content</span>
                <button onClick={() => setSidebarOpen(false)} className="hover:bg-slate-100 p-1">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto">
                {course.curriculum.map((section, i) => (
                  <div key={i} className="border-b border-slate-200">
                    <div 
                      className="flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors"
                      onClick={() => toggleSection(i)}
                    >
                      <div>
                        <p className="text-sm font-bold">Section {i + 1}: {section.title}</p>
                        <p className="text-xs text-slate-500 mt-1">0 / {section.lessons.length} | {section.duration}</p>
                      </div>
                      <motion.div
                        animate={{ rotate: expandedSections.includes(i) ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      </motion.div>
                    </div>
                    
                    {expandedSections.includes(i) && (
                      <div className="bg-white">
                        {section.lessons.map((lesson, j) => (
                          <div 
                            key={j} 
                            className={`p-4 border-b border-slate-100 cursor-pointer transition-colors ${activeLesson.section === i && activeLesson.lesson === j ? 'bg-slate-100' : 'hover:bg-slate-50'}`}
                            onClick={() => setActiveLesson({ section: i, lesson: j })}
                          >
                            <div className="flex gap-3">
                              <div className="shrink-0 mt-1">
                                {i < activeLesson.section || (i === activeLesson.section && j < activeLesson.lesson) ? (
                                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                                ) : (
                                  <div className="w-4 h-4 border-2 border-slate-300"></div>
                                )}
                              </div>
                              <div>
                                <p className="text-sm font-medium mb-1">{j + 1}. {lesson.title}</p>
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                  <PlayCircle className="w-3 h-3" />
                                  <span>{lesson.duration}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
        
        {!sidebarOpen && (
          <button 
            onClick={() => setSidebarOpen(true)}
            className="fixed right-0 top-1/2 -translate-y-1/2 bg-secondary text-white p-2 z-40 shadow-xl"
          >
            <Menu className="w-6 h-6" />
          </button>
        )}
      </div>
    </div>
  );
}
