'use client';

import * as React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Trash2, ShoppingBag, ArrowRight, Star } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'motion/react';

export default function CartPage() {
  const { cart, removeFromCart, totalPrice, totalItems } = useCart();

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-32 pb-24">
        <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>
        
        {totalItems === 0 ? (
          <div className="text-center py-20 border border-dashed border-slate-200">
            <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-xl text-slate-500 mb-8">Your cart is empty. Keep shopping to find a course!</p>
            <Link href="/">
              <Button className="h-12 px-8 bg-primary text-white font-bold">
                Keep Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1 space-y-6">
              <p className="font-bold text-slate-700">{totalItems} Courses in Cart</p>
              
              {cart.map((item) => (
                <motion.div 
                  layout
                  key={item.id}
                  className="flex flex-col sm:flex-row gap-6 p-4 border border-slate-200 hover:shadow-md transition-shadow"
                >
                  <div className="relative w-full sm:w-40 aspect-video shrink-0">
                    <Image 
                      src={item.image} 
                      alt={item.title} 
                      fill 
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <Link href={`/course/${item.id}`}>
                          <h3 className="font-bold text-lg hover:text-primary transition-colors line-clamp-2">
                            {item.title}
                          </h3>
                        </Link>
                        <span className="text-xl font-bold text-primary">{item.price}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">By {item.instructor}</p>
                      
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-sm font-bold text-orange-700">{item.rating}</span>
                        <div className="flex items-center">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <Star key={i} className={`w-3 h-3 ${i <= Math.floor(item.rating) ? 'fill-orange-400 text-orange-400' : 'text-slate-300'}`} />
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex gap-4 text-xs text-slate-500">
                        <span>{item.duration}</span>
                        <span>{item.lessons} lessons</span>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm font-bold"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="lg:w-[350px] shrink-0">
              <div className="bg-slate-50 p-6 border border-slate-200 sticky top-24">
                <h2 className="text-lg font-bold text-slate-500 mb-2">Total:</h2>
                <p className="text-4xl font-bold text-secondary mb-6">${totalPrice.toFixed(2)}</p>
                
                <Button className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold text-lg mb-4">
                  Checkout
                </Button>
                
                <div className="border-t border-slate-200 pt-6 mt-6">
                  <p className="font-bold text-sm mb-4">Promotions</p>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Enter Coupon" 
                      className="flex-1 h-10 px-3 border border-slate-300 bg-white text-sm"
                    />
                    <Button variant="outline" className="h-10 border-secondary font-bold">Apply</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <Footer />
    </main>
  );
}
