'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Star, Twitter, Linkedin, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const mentors = [
  {
    id: 1,
    name: 'Dr. Angela Yu',
    role: 'Lead Developer & Instructor',
    image: 'https://picsum.photos/seed/mentor1/400/400',
    rating: 4.9,
    students: '2.5M+',
    courses: 12,
  },
  {
    id: 2,
    name: 'Colt Steele',
    role: 'Web Development Expert',
    image: 'https://picsum.photos/seed/mentor2/400/400',
    rating: 4.8,
    students: '1.8M+',
    courses: 8,
  },
  {
    id: 3,
    name: 'Jose Portilla',
    role: 'Data Science Specialist',
    image: 'https://picsum.photos/seed/mentor3/400/400',
    rating: 4.8,
    students: '3.2M+',
    courses: 15,
  },
  {
    id: 4,
    name: 'Maximilian Schwarzmüller',
    role: 'Frontend Architect',
    image: 'https://picsum.photos/seed/mentor4/400/400',
    rating: 4.9,
    students: '2.1M+',
    courses: 20,
  },
];

export function Mentors() {
  return (
    <section id="mentors" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-secondary mb-4">
            Learn from the best instructors
          </h2>
          <p className="text-lg text-slate-600">
            Our instructors are real-world experts who are passionate about teaching and helping you reach your goals.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mentors.map((mentor, index) => (
            <motion.div
              key={mentor.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative mb-6 overflow-hidden aspect-square">
                <Image
                  src={mentor.image}
                  alt={mentor.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                  <div className="flex gap-4">
                    <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                      <Twitter className="w-5 h-5" />
                    </Button>
                    <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                      <Linkedin className="w-5 h-5" />
                    </Button>
                    <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                      <Github className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-xl font-bold text-secondary mb-1">{mentor.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{mentor.role}</p>
                
                <div className="flex items-center justify-center gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="font-bold text-secondary">{mentor.rating}</span>
                  </div>
                  <div className="w-1 h-1 bg-slate-300"></div>
                  <span>{mentor.students} Students</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
