"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About us" },
  { href: "/submit-complaint", label: "Submit Complaint" },
  { href: "/awareness", label: "Awareness" },
  { href: "/sessions", label: "Sessions" },
  { href: "/login", label: "Login" },
];

export function Navigation() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className='fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-white/20 px-4 sm:px-6 py-4 shadow-lg'
    >
      <div className='max-w-7xl mx-auto flex items-center justify-between'>
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <Link
            href='/'
            className='text-xl sm:text-2xl font-bold text-gray-900 tracking-tight'
          >
            SafeSpace
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <div className='hidden md:flex items-center space-x-6 lg:space-x-8'>
          {navItems.map((item, index) => (
            <motion.div
              key={item.href}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
                ease: "easeOut",
              }}
            >
              <Link
                href={item.href}
                className={cn(
                  "relative text-sm font-medium transition-all duration-300 hover:text-blue-600 px-3 py-2 rounded-lg",
                  pathname === item.href
                    ? "text-blue-600 bg-blue-50/50"
                    : "text-gray-700 hover:bg-white/50"
                )}
              >
                {item.label}
                {pathname === item.href && (
                  <motion.div
                    layoutId='activeTab'
                    className='absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full'
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={toggleMobileMenu}
          className='md:hidden relative z-50 flex flex-col justify-center items-center w-8 h-8 bg-transparent border-none cursor-pointer'
          aria-label='Toggle mobile menu'
        >
          <motion.span
            animate={
              isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }
            }
            transition={{ duration: 0.3 }}
            className='block w-6 h-0.5 bg-gray-900 rounded-sm'
          />
          <motion.span
            animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.3 }}
            className='block w-6 h-0.5 bg-gray-900 rounded-sm mt-1'
          />
          <motion.span
            animate={
              isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }
            }
            transition={{ duration: 0.3 }}
            className='block w-6 h-0.5 bg-gray-900 rounded-sm mt-1'
          />
        </motion.button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className='md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40'
              onClick={closeMobileMenu}
            />
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className='md:hidden fixed top-0 right-0 h-full w-72 max-w-[80vw] bg-white/95 backdrop-blur-md shadow-2xl z-50 border-l border-white/20'
            >
              {/* Mobile Menu Header */}
              <div className='flex items-center justify-between p-6 border-b border-gray-200'>
                <span className='text-lg font-semibold text-gray-900'>
                  Menu
                </span>
                <button
                  onClick={closeMobileMenu}
                  className='p-2 rounded-lg hover:bg-gray-100 transition-colors'
                  aria-label='Close menu'
                >
                  <svg
                    className='w-5 h-5'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M6 18L18 6M6 6l12 12'
                    />
                  </svg>
                </button>
              </div>

              {/* Mobile Menu Items */}
              <div className='flex flex-col p-6 space-y-2'>
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.1,
                      ease: "easeOut",
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={closeMobileMenu}
                      className={cn(
                        "block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-all duration-300",
                        pathname === item.href
                          ? "text-blue-600 bg-blue-50 border-l-4 border-blue-600"
                          : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
