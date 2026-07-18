import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import AtomicModel from '@/components/AtomicModel';

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen pt-32 md:pt-40 pb-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-cyan-900/20 to-slate-900 dark:from-slate-950 dark:via-cyan-950/30 dark:to-slate-950" />
        <img
          src="/manus-storage/hero-gradient-bg_35d7dddb.png"
          alt="Hero background"
          className="absolute inset-0 w-full h-full object-cover opacity-40 dark:opacity-30"
        />
      </div>

      {/* Floating Accent Elements */}
      <div className="absolute top-20 right-10 w-40 h-40 bg-cyan-400/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-40 left-10 w-60 h-60 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-1 space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-5xl font-bold bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
                Where Vision Meets Code
              </h1>
              <p className="text-lg md:text-xl text-slate-300 dark:text-slate-400 leading-relaxed">
                Crafting beautiful, interactive digital experiences with modern design and cutting-edge technology.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-cyan-400 hover:bg-cyan-500 text-slate-900 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                Explore My Work
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 rounded-lg transition-all duration-300"
              >
                Get in Touch
              </Button>
            </div>
          </div>

          {/* Center - Atomic Model */}
          <div className="lg:col-span-1 flex items-center justify-center hidden lg:flex">
            <div className="animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <AtomicModel />
            </div>
          </div>

          {/* Right Glassmorphic Card */}
          <div className="lg:col-span-1 relative hidden md:block">
            <div className="glass-dark dark:glass p-8 space-y-6 animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <div className="space-y-2">
                <h3 className="text-cyan-400 font-sora font-bold text-sm uppercase tracking-wider">Featured</h3>
                <p className="text-2xl font-sora font-bold text-white">
                  Modern Portfolio Platform
                </p>
              </div>

              <p className="text-slate-300 dark:text-slate-400 leading-relaxed">
                A showcase of creative projects built with React, Tailwind CSS, and modern web technologies. Experience smooth animations and glassmorphic design.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                <div className="text-center">
                  <p className="text-2xl font-bold text-cyan-400">12+</p>
                  <p className="text-xs text-slate-400">Projects</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-cyan-400">100%</p>
                  <p className="text-xs text-slate-400">Custom</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-cyan-400">∞</p>
                  <p className="text-xs text-slate-400">Potential</p>
                </div>
              </div>
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-transparent rounded-xl blur-2xl -z-10" />
          </div>
        </div>

        {/* Atomic Model for Medium Screens */}
        <div className="mt-12 flex items-center justify-center hidden md:flex lg:hidden">
          <div className="animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <AtomicModel />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
        <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex items-center justify-center">
          <div className="w-1 h-2 bg-cyan-400 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
