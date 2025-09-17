"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  Shield,
  Users,
  BookOpen,
  AlertTriangle,
  ChevronRight,
  Target,
  Eye,
  Heart,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className='min-h-screen pt-20'>
      <section className='relative h-[600px] flex items-center justify-center text-white overflow-hidden bg-blue-900'>
        <div className='absolute inset-0 bg-gradient-to-r from-blue-900/50 to-blue-700/50 z-10'></div>
        <Image
          src='/images/university-hero.jpg'
          alt='University Building'
          fill
          className='object-cover z-0'
          priority
        />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className='relative z-20 text-center max-w-5xl px-6'
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className='text-6xl font-bold mb-6 leading-tight text-white drop-shadow-lg'
          >
            Welcome to{" "}
            <span className='text-blue-200 drop-shadow-lg'>SAFESPACE</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className='text-2xl mb-4 font-light text-white drop-shadow-md'
          >
            Sindh University's Confidential Anti-Harassment System
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className='text-xl text-blue-100 drop-shadow-md'
          >
            Digital, Secure, and Supportive.
          </motion.p>
        </motion.div>
      </section>

      <section className='py-20 bg-gradient-to-br from-gray-50 to-white'>
        <div className='max-w-7xl mx-auto px-6'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className='text-4xl font-bold text-gray-900 mb-8 flex items-center'>
                <Users className='w-10 h-10 text-blue-600 mr-4' />
                Directors' Message
              </h2>
              <div className='space-y-6 text-gray-700 leading-relaxed'>
                <p className='text-lg'>
                  Lorem ipsum dolor sit amet consectetur. Dui phar habitant
                  euismod fusce eu ultrices nulla est. Vel pellentesque facilisi
                  elit scelerisque integer sollicitudin neque vel pellentesque
                  facilisi elit scelerisque integer sollicitudin neque.
                </p>
                <p className='text-lg'>
                  Accumsan bibendum tempor leo tortor. Rutrum rutique in
                  scelerisque etiam magna arcu aliquam dui et etiam. Aliquam
                  aliquam odio urna posuere et. Consectetur eget suscipit
                  aliquam mauris pretium consequat. Adipiscing felis viverra
                  lectus sit.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className='flex justify-center'
            >
              <div className='relative group'>
                <div className='absolute -inset-4 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300'></div>
                <div className='relative bg-gradient-to-br from-blue-600 to-blue-500 rounded-2xl p-6 shadow-2xl'>
                  <Image
                    src='/images/director-portrait.jpg'
                    alt='Director'
                    width={400}
                    height={500}
                    className='w-full h-full object-cover rounded-xl'
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className='py-20 bg-white'>
        <div className='max-w-5xl mx-auto px-6'>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className='p-12 shadow-2xl border-0 bg-gradient-to-br from-blue-50 to-white'>
              <CardContent className='text-center'>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className='w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg'
                >
                  <Target className='w-10 h-10 text-white' />
                </motion.div>
                <h2 className='text-4xl font-bold text-gray-900 mb-8'>
                  Our Mission
                </h2>
                <p className='text-xl text-gray-700 leading-relaxed'>
                  To uphold the dignity, safety, and rights of every student by
                  providing a confidential, accessible, and student-centered
                  digital platform against harassment. SafeSpace ensures that
                  voices are heard, complaints are addressed fairly, and
                  awareness is fostered across the campus community.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className='py-20 bg-gradient-to-br from-gray-50 to-blue-50'>
        <div className='max-w-7xl mx-auto px-6'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className='text-4xl font-bold text-gray-900 mb-8 flex items-center'>
                <AlertTriangle className='w-10 h-10 text-orange-600 mr-4' />
                Understanding Harassment
              </h2>
              <div className='space-y-6 text-gray-700 leading-relaxed'>
                <p className='text-lg'>
                  Harassment is any unwanted behavior, verbal, physical,
                  psychological, or online, that causes discomfort, fear, or
                  humiliation. It can happen to anyone, anywhere, and often
                  creates unsafe environments.
                </p>
                <p className='text-lg'>
                  Whether it's based on gender, race, religion, sexual
                  orientation, gender, or background, harassment takes different
                  shapes: from words and actions to cyberbullying and
                  discrimination. Recognizing these patterns is the first step
                  toward creating safer spaces for everyone.
                </p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button className='bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-8 py-3 text-lg shadow-lg'>
                    <BookOpen className='w-5 h-5 mr-2' />
                    Educate Yourself
                  </Button>
                </motion.div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className='flex justify-center'
            >
              <div className='relative'>
                <div className='w-96 h-80 bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl flex items-center justify-center shadow-2xl'>
                  <AlertTriangle className='w-32 h-32 text-orange-500' />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className='py-20 bg-white'>
        <div className='max-w-5xl mx-auto px-6 text-center'>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className='flex items-center justify-center mb-8'>
              <Eye className='w-10 h-10 text-green-600 mr-4' />
              <h2 className='text-4xl font-bold text-gray-900'>
                Upcoming Awareness Programs
              </h2>
            </div>
            <p className='text-xl text-gray-700 leading-relaxed mb-10 max-w-4xl mx-auto'>
              Raising awareness about harassment is essential for creating a
              safe and supportive environment for everyone. Our upcoming
              programs include interactive awareness sessions where students and
              attendees can learn, share, and engage in meaningful discussions.
              Click below to explore upcoming sessions and details.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className='bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white px-10 py-4 text-lg shadow-lg'>
                <ChevronRight className='w-5 h-5 mr-2' />
                Get Details
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className='py-20 bg-blue-800 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 relative overflow-hidden z-40'>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fillRule=%22evenodd%22%3E%3Cg%20fill=%22%23ffffff%22%20fillOpacity=%220.1%22%3E%3Ccircle%20cx=%2230%22%20cy=%2230%22%20r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
        <div className='max-w-5xl mx-auto px-6 text-center text-white relative z-50'>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className='flex items-center justify-center mb-6'>
              <Shield className='w-12 h-12 text-blue-200 mr-4' />
              <h2 className='text-4xl font-bold text-white drop-shadow-lg'>
                Want to file a Complaint?
              </h2>
            </div>
            <p className='text-2xl mb-10 text-white drop-shadow-md'>
              Submit your complaint through this secure form
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href='/submit-complaint'>
                <Button className='bg-white text-blue-600 hover:bg-blue-50 px-12 py-4 text-xl font-semibold shadow-2xl'>
                  <Heart className='w-6 h-6 mr-3' />
                  Report Safely
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
