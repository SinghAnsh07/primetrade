'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { CheckCircle, Zap, Shield, TrendingUp } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative flex-1 flex items-center justify-center overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-purple-600/20 to-cyan-600/20 blur-3xl"></div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
          <div className="flex flex-col items-center text-center space-y-8 animate-fade-in">
            {/* Logo/Brand */}
            <div className="flex items-center justify-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold gradient-text">PrimeTrade</h1>
            </div>
            {/* Hero Title */}
            <div className="space-y-4">
              <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight">
                Manage Your Tasks
              </h2>
              <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight">
                <span className="gradient-text">Like a Pro</span>
              </h2>
            </div>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-muted max-w-3xl mx-auto px-4">
              A modern, secure, and beautiful task management platform built with cutting-edge technology.
              Stay organized, boost productivity, and achieve your goals.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => router.push('/signup')}
                className="btn btn-primary text-lg px-10 py-4 min-w-[200px]"
              >
                Get Started Free
              </button>
              <button
                onClick={() => router.push('/login')}
                className="btn btn-secondary text-lg px-10 py-4 min-w-[200px]"
              >
                Sign In
              </button>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-12 w-full max-w-5xl">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="card glass text-center animate-fade-in hover:scale-105 transition-transform"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-600/20 to-purple-600/20 flex items-center justify-center mx-auto mb-3">
                    {feature.icon}
                  </div>
                  <h3 className="text-base font-semibold mb-1.5">{feature.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-16 w-full max-w-4xl">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-5xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] py-6">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm text-muted">
            © 2026 PrimeTrade. Built with Next.js, Express, and MongoDB.
          </p>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    icon: <CheckCircle className="w-6 h-6 text-indigo-400" />,
    title: 'Task Management',
    description: 'Create, update, and organize your tasks with ease',
  },
  {
    icon: <Shield className="w-6 h-6 text-purple-400" />,
    title: 'Secure Auth',
    description: 'JWT-based authentication with encrypted passwords',
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-cyan-400" />,
    title: 'Track Progress',
    description: 'Monitor your productivity with status tracking',
  },
  {
    icon: <Zap className="w-6 h-6 text-indigo-400" />,
    title: 'Fast & Modern',
    description: 'Built with Next.js for blazing fast performance',
  },
];

const stats = [
  { value: '100%', label: 'Secure' },
  { value: 'Modern', label: 'Tech Stack' },
  { value: 'Fast', label: 'Performance' },
];
