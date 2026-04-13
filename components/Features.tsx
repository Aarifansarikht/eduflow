'use client';

import { motion } from 'motion/react';
import { Shield, Zap, Globe, Award, Laptop, Users, Calendar, Heart } from 'lucide-react';

const features = [
  {
    icon: Laptop,
    title: 'Learn anything',
    description: 'Explore any topic, from coding and data science to marketing and design.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Users,
    title: 'Expert instructors',
    description: 'Learn from industry experts who are passionate about teaching.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: Calendar,
    title: 'Flexible learning',
    description: 'Learn at your own pace, with lifetime access on mobile and desktop.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Award,
    title: 'Certificates',
    description: 'Earn a certificate for every course you complete to boost your career.',
    color: 'bg-emerald-50 text-emerald-600',
  },
];

export function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-display text-secondary mb-6 leading-tight">
              Everything you need <br />
              <span className="text-primary">to reach your goals</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We provide a comprehensive learning experience that combines expert instruction with flexible, 
              accessible tools. Whether you&apos;re looking to start a new career or advance in your current one, 
              we have the resources to help you succeed.
            </p>
            <div className="space-y-4">
              {[
                'Access to 210,000+ online courses',
                'Learn from industry experts',
                'Lifetime access to your courses',
                'Earn certificates of completion'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-100 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="p-8 border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl transition-all group"
              >
                <div className={`w-12 h-12 flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${feature.color}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-secondary mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
