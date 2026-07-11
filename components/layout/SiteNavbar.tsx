"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import BookAppointmentModal from "@/components/shared/BookAppointmentModal";
import MotionButton from "@/components/animations/MotionButton";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Find Counsellor", href: "/counselors" },
  { label: "Self Assessment", href: "/assessments" },
  { label: "Wellness Hub", href: "/wellness" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

export default function SiteNavbar({ onBookClick }: { onBookClick?: () => void }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleBookClick = () => {
    if (onBookClick) {
      onBookClick();
    } else {
      setBookingOpen(true);
    }
  };

  return (
    <>
    <BookAppointmentModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    <nav
      className={`bg-white sticky top-0 z-9999 transition-shadow duration-300 ${
        isScrolled ? "shadow-lg" : "shadow-md"
      }`}
    >
      {/* TOP HEADER BAR */}
      <div className="bg-[#D9D5D2] border-b border-[#B8B5B2]">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-5 sm:h-10">
            {/* Left side - Gov branding */}
            <div className="text-[6px] sm:text-[11px] font-bold text-[#333333] tracking-tight leading-[1.2]" style={{ fontFamily: 'Arial, sans-serif' }}>
              भारत सरकार<br />
              <span className="font-semibold">GOVERNMENT OF INDIA</span>
            </div>
            {/* Right side - J&K Administration */}
            <div className="text-[6px] sm:text-[11px] font-bold text-[#333333] tracking-tight leading-[1.2] text-right" style={{ fontFamily: 'Arial, sans-serif' }}>
              जम्मू और कश्मीर प्रशासन<br />
              <span className="font-semibold text-[6px] sm:text-[10px]">J&K ADMINISTRATION</span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN HEADER — sticky on mobile, static on desktop */}
      <div className={`bg-white py-1 sm:py-4 border-b transition-colors duration-300 ${isScrolled ? "border-[#D5D5D5]" : "border-[#E5E5E5]"} shadow-sm`}>
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-1.5 sm:gap-2">

            {/* LEFT: Digital India Logo + Title */}
            <Link href="/" className="flex items-center gap-1.5 sm:gap-4 flex-1 min-w-0">
              <div className="shrink-0">
                <div className="relative w-8 h-6 sm:w-32 sm:h-16 md:w-40 md:h-20">
                  <Image src="/digital-india.png" alt="Digital India" fill className="object-contain" />
                </div>
              </div>

              {/* TITLE */}
              <div className="flex-1 min-w-0 text-center">
                <div className="hidden sm:block mb-0.5 text-[6px] sm:text-sm md:text-lg text-[#003399] font-normal tracking-tight leading-tight truncate" style={{ fontFamily: 'Arial, sans-serif' }}>
                  जिला श्रीनगर–अनंतनाग छात्र एवं युवा डिजिटल परामर्श एवं मार्गदर्शन पोर्टल
                </div>
                <h1
                  className="sm:hidden font-bold text-black leading-tight tracking-tight line-clamp-2"
                  style={{ fontFamily: 'Arial, sans-serif', fontSize: 'clamp(9px, 3.4vw, 13px)' }}
                >
                  YOUTH DIGITAL COUNSELLING &amp; GUIDANCE PORTAL
                </h1>
                <h1 className="hidden sm:block sm:text-lg md:text-2xl lg:text-3xl font-bold text-black leading-tight tracking-tight" style={{ fontFamily: 'Arial, sans-serif' }}>
                  YOUTH DIGITAL COUNSELLING &amp; GUIDANCE PORTAL
                </h1>
              </div>
            </Link>

            {/* RIGHT: Logo — hidden on mobile */}
            <div className="hidden sm:block shrink-0 ml-2 lg:ml-4">
              <div className="relative sm:w-32 sm:h-16 lg:w-64 lg:h-16 xl:w-80 xl:h-20">
                <Image src="/logo.png" alt="Logo" fill className="object-contain" />
              </div>
            </div>

            {/* Mobile menu button */}
            <motion.button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-1 sm:p-2 text-gray-700 hover:bg-gray-100 rounded-md shrink-0"
              aria-label="Toggle menu"
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="block"
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="block"
                  >
                    <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* NAVIGATION BAR — sticky on desktop only */}
      <div className="bg-[#E8E8E8] border-b-2 border-[#CCCCCC] shadow-sm hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start gap-1">
            {navLinks.map((link) => {
              const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative py-2.5 px-4 text-[13px] font-semibold transition-colors ${
                    isActive ? "text-white" : "bg-transparent text-[#333333] hover:bg-[#D5D5D5]"
                  }`}
                  style={{ fontFamily: 'Arial, sans-serif' }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 bg-[#FFA500] -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
            <MotionButton
              onClick={handleBookClick}
              className="ml-auto py-2.5 px-5 text-[13px] font-bold bg-[#28A745] text-white hover:bg-[#218838] transition-colors shadow-sm"
              lift={false}
            >
              <span style={{ fontFamily: 'Arial, sans-serif' }}>BOOK SESSION</span>
            </MotionButton>
            <MotionButton
              href="/login"
              className="py-2.5 px-5 text-[13px] font-bold bg-[#1a3a6b] text-white hover:bg-[#15305a] transition-colors shadow-sm inline-block"
              lift={false}
            >
              <span style={{ fontFamily: 'Arial, sans-serif' }}>LOGIN</span>
            </MotionButton>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden bg-white border-t-2 border-orange-500 shadow-lg overflow-hidden"
          >
            <motion.div
              className="max-w-7xl mx-auto px-4 py-3"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.05 } },
              }}
              initial="hidden"
              animate="visible"
            >
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <motion.div
                    key={link.label}
                    variants={{
                      hidden: { opacity: 0, x: -12 },
                      visible: { opacity: 1, x: 0 },
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-3 px-4 text-sm font-semibold uppercase transition-colors border-l-4 ${
                        isActive
                          ? "text-orange-600 bg-orange-50 border-orange-600"
                          : "text-gray-700 border-transparent hover:border-orange-400 hover:bg-gray-50"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="mt-3 pt-3 border-t border-gray-200 flex gap-2"
              >
                <MotionButton
                  onClick={() => { setMobileOpen(false); handleBookClick(); }}
                  className="flex-1 py-3 px-4 text-sm font-bold uppercase bg-green-600 text-white hover:bg-green-700 transition-colors rounded-sm"
                  lift={false}
                >
                  Book Session
                </MotionButton>
                <MotionButton
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 py-3 px-4 text-sm font-bold uppercase bg-[#1a3a6b] text-white hover:bg-[#15305a] transition-colors rounded-sm text-center inline-block"
                  lift={false}
                >
                  Login
                </MotionButton>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </>
  );
}
