import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { TrustedBy } from '@/components/TrustedBy';
import { Features } from '@/components/Features';
import { Courses } from '@/components/Courses';
import { Mentors } from '@/components/Mentors';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Features />
      <Courses />
      <Mentors />
      
      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 max-w-3xl mx-auto leading-tight">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Join thousands of students and start learning today. Get unlimited access to all our premium courses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary font-bold px-10 py-4 rounded-full hover:bg-slate-100 transition-all text-lg shadow-xl hover:scale-105 active:scale-95">
              Join for Free
            </button>
            <button className="bg-transparent border-2 border-white/30 text-white font-bold px-10 py-4 rounded-full hover:bg-white/10 transition-all text-lg backdrop-blur-sm">
              View Courses
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
