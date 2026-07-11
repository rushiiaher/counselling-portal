'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SiteNavbar from '@/components/layout/SiteNavbar';
import FadeIn from '@/components/animations/FadeIn';
import MotionCard from '@/components/animations/MotionCard';
import ParallaxLayer from '@/components/animations/ParallaxLayer';
import { ChevronRight, Building2, MapPin, Phone, Mail, Clock } from 'lucide-react';

const FILTERS = ['All Resources', 'Mental Health', 'Stress & Anxiety', 'Career', 'Trauma & Healing', 'Study Skills', 'Guided Meditations'];

const resources = [
  {
    id: 6,
    type: 'Video',
    typeBg: 'bg-red-50',
    typeText: 'text-red-500',
    thumbBg: 'bg-red-50',
    category: 'Mental Health',
    categoryColor: 'text-[#c07a2a]',
    title: 'Healthy vs. Toxic Relationships — Recognizing the Signs',
    desc: 'How to identify unhealthy patterns in friendships, family, and romantic relationships.',
    author: 'Dr. Sameer Malik',
    meta: '4,100 views',
    duration: '12:00',
    filter: 'Mental Health',
    icon: (
      <svg className="w-8 h-8 text-red-200" fill="none" stroke="currentColor" strokeWidth={1.2} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="7" />
      </svg>
    ),
  },
  {
    id: 2,
    type: 'Article',
    typeBg: 'bg-emerald-50',
    typeText: 'text-emerald-600',
    thumbBg: 'bg-emerald-100',
    category: 'Trauma & Healing',
    categoryColor: 'text-[#c07a2a]',
    title: 'Understanding PTSD: A Guide for J&K Students',
    desc: 'What conflict-related trauma looks like, and why seeking help is a sign of strength, not weakness.',
    author: 'Mental Health Team',
    meta: '8 min read',
    duration: null,
    filter: 'Trauma & Healing',
    icon: (
      <svg className="w-8 h-8 text-emerald-300" fill="none" stroke="currentColor" strokeWidth={1.2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    id: 3,
    type: 'Guide',
    typeBg: 'bg-yellow-50',
    typeText: 'text-yellow-700',
    thumbBg: 'bg-yellow-50',
    category: 'Career',
    categoryColor: 'text-[#c07a2a]',
    title: 'Career Paths After Class 12 in J&K — Complete Guide',
    desc: 'Engineering, medicine, law, arts, civil services — a complete breakdown of every option available.',
    author: 'Career Team',
    meta: '15 min read',
    duration: null,
    filter: 'Career',
    icon: (
      <svg className="w-8 h-8 text-yellow-300" fill="none" stroke="currentColor" strokeWidth={1.2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
  },
  {
    id: 4,
    type: 'Meditation',
    typeBg: 'bg-purple-50',
    typeText: 'text-purple-600',
    thumbBg: 'bg-purple-100',
    category: 'Guided Meditation',
    categoryColor: 'text-[#c07a2a]',
    title: '10-Minute Guided Meditation for Anxiety Relief',
    desc: 'A calming audio meditation in Urdu and English, designed for students experiencing persistent worry.',
    author: 'Wellness Team',
    meta: '1,890 listens',
    duration: '10:00',
    filter: 'Guided Meditations',
    icon: (
      <svg className="w-8 h-8 text-purple-300" fill="none" stroke="currentColor" strokeWidth={1.2} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    id: 5,
    type: 'Article',
    typeBg: 'bg-emerald-50',
    typeText: 'text-emerald-600',
    thumbBg: 'bg-blue-50',
    category: 'Study Skills',
    categoryColor: 'text-[#c07a2a]',
    title: 'How to Build Effective Study Habits in 7 Days',
    desc: 'Science-backed study techniques that work even when you\'re struggling emotionally or mentally.',
    author: 'Dr. Nighat Bhat',
    meta: '6 min read',
    duration: null,
    filter: 'Study Skills',
    icon: (
      <svg className="w-8 h-8 text-blue-300" fill="none" stroke="currentColor" strokeWidth={1.2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 8.25h15m-16.5 7.5h15m-1.8-13.5l-3.9 19.5m-2.1-19.5l-3.9 19.5" />
      </svg>
    ),
  },
  {
    id: 1,
    type: 'Video',
    typeBg: 'bg-blue-50',
    typeText: 'text-blue-600',
    thumbBg: 'bg-blue-100',
    category: 'Stress & Anxiety',
    categoryColor: 'text-[#c07a2a]',
    title: '5-Minute Breathing Technique for Exam Stress',
    desc: 'A simple box-breathing exercise proven to reduce exam anxiety in under 5 minutes.',
    author: 'Dr. Aamir Wani',
    meta: '3,200 views',
    duration: '8:45',
    filter: 'Stress & Anxiety',
    icon: (
      <svg className="w-8 h-8 text-blue-300" fill="none" stroke="currentColor" strokeWidth={1.2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function WellnessHubPage() {
  const [activeFilter, setActiveFilter] = useState('All Resources');

  const filtered = activeFilter === 'All Resources'
    ? resources
    : resources.filter((r) => r.filter === activeFilter);

  return (
    <div className="min-h-screen bg-white font-sans">
      <SiteNavbar />

      {/* HERO BANNER */}
      <section className="relative overflow-hidden h-80">
        <ParallaxLayer className="absolute inset-0" strength={30}>
          <img
            src="/well.jpg"
            alt="Wellness Hub"
            className="w-full h-full object-cover object-center scale-110"
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-[#1a3a6b]/65" />
        <div className="absolute inset-0 flex items-center">
          <FadeIn className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="flex items-center gap-2 text-blue-200 text-sm mb-4">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="text-white">Wellness Hub</span>
            </div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Wellness Hub — <em className="italic">Learn &amp; Grow</em></h1>
            <p className="text-blue-100 text-base md:text-lg max-w-2xl leading-relaxed">
              Articles, videos, exercises and guides for mental health, career and personal growth.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* FILTER TABS */}
      <section className="px-6 py-5 border-b border-orange-100 sticky top-0 z-30" style={{ background: 'linear-gradient(to bottom, #fff5e6, #ffffff, #eaf6ea)' }}>
        <div className="max-w-5xl mx-auto flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <motion.button
              key={f}
              onClick={() => setActiveFilter(f)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-150 ${
                activeFilter === f
                  ? 'text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-400'
              }`}
            >
              {activeFilter === f && (
                <motion.span
                  layoutId="wellness-active-filter"
                  className="absolute inset-0 bg-[#1a2e4a] rounded-full -z-10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {f}
            </motion.button>
          ))}
        </div>
      </section>

      {/* RESOURCE GRID */}
      <section className="py-10 px-6" style={{ background: 'linear-gradient(to bottom, #fff5e6, #ffffff, #eaf6ea)' }}>
        <div className="max-w-5xl mx-auto">
          <motion.div layout className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            <AnimatePresence mode="popLayout">
            {filtered.map((r) => (
              <motion.div
                key={r.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
              <MotionCard
                className="group bg-white border border-gray-100 rounded-xl sm:rounded-2xl overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col cursor-pointer h-full"
              >
                {/* Thumbnail */}
                <div className={`relative ${r.thumbBg} h-28 sm:h-44 flex items-center justify-center overflow-hidden`}>
                  {r.id === 1 ? (
                    <img src="/stress.png" alt={r.title} className="w-full h-full object-cover object-[30%] group-hover:scale-105 transition-transform duration-500" />
                  ) : r.id === 2 ? (
                    <img src="/trauma.png" alt={r.title} className="w-full h-full object-cover object-[30%] group-hover:scale-105 transition-transform duration-500" />
                  ) : r.id === 3 ? (
                    <img src="/career1.png" alt={r.title} className="w-full h-full object-cover object-[30%] group-hover:scale-105 transition-transform duration-500" />
                  ) : r.id === 4 ? (
                    <img src="/meditation.png" alt={r.title} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                  ) : r.id === 5 ? (
                    <img src="/study.png" alt={r.title} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <img src="/mental health.png" alt={r.title} className="w-full h-full object-cover object-[30%] group-hover:scale-105 transition-transform duration-500" />
                  )}
                </div>

                {/* Body */}
                <div className="p-2 sm:p-5 flex flex-col gap-1 sm:gap-2">
                  <span className={`text-[8px] sm:text-[10px] font-bold uppercase tracking-widest ${r.categoryColor} h-3 sm:h-auto`}>
                    {r.category}
                  </span>
                  <h3 className="font-bold text-[#1a2e4a] text-[11px] sm:text-sm leading-snug group-hover:text-[#2d5fa6] transition-colors line-clamp-2 sm:line-clamp-none">
                    {r.title}
                  </h3>
                  <p className="text-gray-500 text-[10px] sm:text-xs leading-relaxed hidden sm:block">{r.desc}</p>
                </div>
              </MotionCard>
              </motion.div>
            ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-gray-400 text-sm">
              No resources found for this category.
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <FadeIn as="footer" amount={0.05} className="bg-[#1a3a6b] text-white border-t border-blue-800">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-[#1a3a6b]" />
                </div>
                <div>
                  <p className="font-bold text-sm">District Counselling Center</p>
                  <p className="text-blue-300 text-xs">Govt. of India</p>
                </div>
              </div>
              <p className="text-blue-200 text-sm leading-relaxed">
                Providing professional counselling and guidance services to empower the youth and families of our district.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-base mb-4 text-blue-100">Quick Links</h4>
              <ul className="space-y-2">
                {[{ label: 'Home', href: '/' }, { label: 'About Us', href: '/about' }, { label: 'Services', href: '/services' }, { label: 'Counsellors', href: '/counselors' }, { label: 'Contact', href: '/contact' }].map((link) => (
                  <li key={link.label}><Link href={link.href} className="text-blue-300 hover:text-white text-sm transition-colors">{link.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-base mb-4 text-blue-100">Our Services</h4>
              <ul className="space-y-2">
                {['Career Counselling', 'Educational Guidance', 'Mental Wellness', 'Youth Guidance', 'Skill Development', 'Family Counselling'].map((service) => (
                  <li key={service}><Link href="/services" className="text-blue-300 hover:text-white text-sm transition-colors">{service}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-base mb-4 text-blue-100">Contact</h4>
              <ul className="space-y-2 text-blue-300 text-sm">
                <li className="flex items-start gap-2"><MapPin className="w-4 h-4 shrink-0 mt-0.5" /> Civil Lines, District HQ – 110001</li>
                <li className="flex items-center gap-2"><Phone className="w-4 h-4 shrink-0" /> Helpline: 1800-XXX-XXXX</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4 shrink-0" /> info@dcc.gov.in</li>
                <li className="flex items-center gap-2"><Clock className="w-4 h-4 shrink-0" /> Mon–Fri: 9 AM – 5 PM</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-blue-300 text-sm">© 2025 District Counselling Center, Government of India. All Rights Reserved.</p>
            <div className="flex gap-4 text-sm">
              <a href="#" className="text-blue-300 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-blue-300 hover:text-white transition-colors">Terms of Use</a>
              <a href="#" className="text-blue-300 hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </FadeIn>

    </div>
  );
}
