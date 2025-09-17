"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Calendar, Clock, MapPin, Users, Presentation } from "lucide-react"

export default function SessionsPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)) // January 2026

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = (firstDay.getDay() + 6) % 7 // Adjust for Monday start

    const days = []

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }

    return days
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const days = getDaysInMonth(currentDate)

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fillRule=%22evenodd%22%3E%3Cg%20fill=%22%23ffffff%22%20fillOpacity=%220.1%22%3E%3Ccircle%20cx=%2230%22%20cy=%2230%22%20r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold mb-6 flex items-center justify-center"
          >
            <Calendar className="w-12 h-12 mr-4 text-blue-300" />
            Upcoming Sessions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-blue-100"
          >
            Know when and where the sessions are being held
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 text-center mb-16 flex items-center justify-center"
          >
            <Calendar className="w-10 h-10 text-blue-600 mr-4" />
            Mark your Calendar
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 shadow-2xl border-0 bg-white">
              <CardContent>
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </h3>
                  <div className="flex items-center space-x-3">
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigateMonth("prev")}
                        className="p-3 hover:bg-blue-50 hover:border-blue-300"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigateMonth("next")}
                        className="p-3 hover:bg-blue-50 hover:border-blue-300"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </Button>
                    </motion.div>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-2 mb-4">
                  {/* Day headers */}
                  {daysOfWeek.map((day) => (
                    <div
                      key={day}
                      className="p-4 text-center text-sm font-semibold text-gray-600 bg-gray-100 rounded-lg"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {/* Calendar days */}
                  {days.map((day, index) => (
                    <div key={index} className="aspect-square">
                      {day && (
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className={`w-full h-full flex items-center justify-center text-sm cursor-pointer rounded-lg transition-all duration-300 ${
                            day === 15
                              ? "bg-gradient-to-br from-blue-600 to-blue-500 text-white font-bold shadow-lg"
                              : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                          }`}
                        >
                          {day}
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 text-center mb-16 flex items-center justify-center"
          >
            <Presentation className="w-10 h-10 text-green-600 mr-4" />
            Seminar Details
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="p-12 shadow-2xl border-0 bg-gradient-to-br from-white to-blue-50">
              <CardContent>
                <h3 className="text-3xl font-bold text-gray-900 text-center mb-12 flex items-center justify-center">
                  <Users className="w-8 h-8 text-blue-600 mr-3" />
                  Seminar: Workplace Harassment
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-8">
                      <p className="text-lg font-semibold text-blue-800 mb-6">Guest Speaker</p>
                      <div className="relative group">
                        <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                        <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden shadow-xl">
                          <Image
                            src="/images/director-portrait.jpg"
                            alt="MS. Meherbano Khan"
                            width={160}
                            height={160}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mb-3">MS. Meherbano Khan</h4>
                      <p className="text-sm text-blue-700 font-medium mb-2">Federal Ombudsperson</p>
                      <p className="text-sm text-gray-600">Government of Sindh, Pakistan</p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-2xl p-8">
                      <p className="text-lg font-semibold text-green-800 mb-6">Presented by</p>
                      <div className="relative group">
                        <div className="absolute -inset-2 bg-gradient-to-r from-green-600 to-green-400 rounded-full blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                        <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden shadow-xl">
                          <Image
                            src="/images/director-portrait.jpg"
                            alt="Prof. Dr. Khaleel ur Rehman"
                            width={160}
                            height={160}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mb-3">Prof. Dr. Khaleel ur Rehman</h4>
                      <p className="text-sm text-green-700 font-medium mb-2">Federal Ombudsperson</p>
                      <p className="text-sm text-gray-600">Government of Sindh, Pakistan</p>
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-lg"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
                        <Calendar className="w-8 h-8 text-white" />
                      </div>
                      <p className="text-lg font-semibold text-gray-900 mb-2">Date</p>
                      <span className="text-gray-700">January 1st, 2026</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
                        <Clock className="w-8 h-8 text-white" />
                      </div>
                      <p className="text-lg font-semibold text-gray-900 mb-2">Time</p>
                      <span className="text-gray-700">10am - 12pm</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
                        <MapPin className="w-8 h-8 text-white" />
                      </div>
                      <p className="text-lg font-semibold text-gray-900 mb-2">Venue</p>
                      <span className="text-gray-700">Aijaz Auditorium, Art Faculty Building</span>
                    </div>
                  </div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
