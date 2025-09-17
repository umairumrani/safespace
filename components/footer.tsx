"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Shield, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-800 via-blue-900 to-slate-900"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fillRule=%22evenodd%22%3E%3Cg%20fill=%22%23ffffff%22%20fillOpacity=%220.03%22%3E%3Ccircle%20cx=%2230%22%20cy=%2230%22%20r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-300 rounded-full flex items-center justify-center mr-4">
                <Shield className="w-6 h-6 text-blue-900" />
              </div>
              <h3 className="text-2xl font-bold text-white">SAFESPACE</h3>
            </div>
            <p className="text-blue-100 leading-relaxed mb-6">
              Shah University's confidential anti-harassment system. Digital, secure, and supportive for all students
              and staff.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <motion.div key={index} whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.9 }}>
                  <div className="w-10 h-10 bg-blue-700 hover:bg-blue-600 rounded-full flex items-center justify-center cursor-pointer transition-colors">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-semibold mb-6 text-blue-100">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/awareness", label: "Awareness" },
                { href: "/sessions", label: "Sessions" },
                { href: "/submit-complaint", label: "Submit Complaint" },
              ].map((link, index) => (
                <motion.li key={index} whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                  <Link
                    href={link.href}
                    className="text-blue-200 hover:text-white transition-colors duration-200 flex items-center"
                  >
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-semibold mb-6 text-blue-100">Contact Information</h4>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center mr-3">
                  <Mail className="w-4 h-4 text-white" />
                </div>
                <span className="text-blue-200">safespace@shahuniversity.edu</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center mr-3">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <span className="text-blue-200">+92 21 1234 5678</span>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center mr-3 mt-1">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <span className="text-blue-200">
                  Shah University Campus
                  <br />
                  Karachi, Pakistan
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-blue-700 mt-12 pt-8 text-center"
        >
          <p className="text-blue-200">
            © 2024 SafeSpace - Shah University. All rights reserved. |
            <Link href="/privacy" className="hover:text-white ml-2 transition-colors">
              Privacy Policy
            </Link>{" "}
            |
            <Link href="/terms" className="hover:text-white ml-2 transition-colors">
              Terms of Service
            </Link>
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
