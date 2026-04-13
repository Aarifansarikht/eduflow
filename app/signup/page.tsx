'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BookOpen, Github, Mail } from 'lucide-react';
import { motion } from 'motion/react';

const signupSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const router = useRouter();

  const onSubmit = async (data: SignupFormValues) => {
    // Simulate signup
    console.log('Signup data:', data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white border border-slate-200 shadow-xl p-8"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="bg-primary p-1.5">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold font-display text-secondary">EduFlow</span>
          </Link>
          <h1 className="text-2xl font-bold text-secondary">Create your account</h1>
          <p className="text-slate-500 mt-2">Join thousands of learners today.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-secondary mb-1">Full Name</label>
            <Input 
              {...register('name')}
              type="text" 
              placeholder="John Doe" 
              className={`h-12 border-slate-200 focus:ring-primary ${errors.name ? 'border-red-500' : ''}`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-bold text-secondary mb-1">Email</label>
            <Input 
              {...register('email')}
              type="email" 
              placeholder="name@example.com" 
              className={`h-12 border-slate-200 focus:ring-primary ${errors.email ? 'border-red-500' : ''}`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-bold text-secondary mb-1">Password</label>
            <Input 
              {...register('password')}
              type="password" 
              placeholder="••••••••" 
              className={`h-12 border-slate-200 focus:ring-primary ${errors.password ? 'border-red-500' : ''}`}
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>

          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full h-12 bg-secondary hover:bg-secondary/90 text-white font-bold text-lg"
          >
            {isSubmitting ? 'Creating account...' : 'Sign up'}
          </Button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-slate-500 font-medium">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" className="h-12 border-slate-200 font-bold">
            <Github className="w-5 h-5 mr-2" />
            GitHub
          </Button>
          <Button variant="outline" className="h-12 border-slate-200 font-bold">
            <Mail className="w-5 h-5 mr-2" />
            Google
          </Button>
        </div>

        <p className="text-center text-sm text-slate-500 mt-8">
          Already have an account?{' '}
          <Link href="/login" className="text-primary font-bold hover:underline">Log in</Link>
        </p>
      </motion.div>
    </div>
  );
}
