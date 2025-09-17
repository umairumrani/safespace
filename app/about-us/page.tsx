"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Target, Eye, Scale, Users, Mail } from "lucide-react"

export default function AboutUsPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-20 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold mb-4"
          >
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl"
          >
            Know who we are and what we do
          </motion.p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="p-12 text-center shadow-2xl border-0 bg-gradient-to-br from-blue-50 to-white">
              <CardContent>
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
                  <Target className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Mission</h2>
                <p className="text-xl text-gray-700 leading-relaxed">
                  To uphold the dignity, safety, and rights of every student by providing a confidential, accessible,
                  and student-centered digital platform against harassment. SafeSpace ensures that voices are heard,
                  complaints are addressed fairly, and awareness is fostered across the campus community.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="p-12 text-center shadow-2xl border-0 bg-white">
              <CardContent>
                <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
                  <Eye className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Vision</h2>
                <p className="text-xl text-gray-700 leading-relaxed">
                  To uphold the dignity, safety, and rights of every student by providing a confidential, accessible,
                  and student-centered digital platform against harassment. SafeSpace ensures that voices are heard,
                  complaints are addressed fairly, and awareness is fostered across the campus community.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">History</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  SafeSpace was developed as part of our university's long-standing commitment to building a safe,
                  inclusive, and respectful learning environment. For years, the university recognized the need for a
                  comprehensive system to address harassment issues, whether occurring in classrooms, dormitories,
                  online spaces, or during campus activities, or fear of retaliation. Traditional reporting mechanisms,
                  which relied on in- person complaints, were not always accessible or comfortable for students,
                  particularly those from marginalized communities or those who had experienced trauma.
                </p>
                <p>
                  To address this gap, the university took a transformative step by digitalizing its anti-harassment
                  unit, creating SafeSpace. This platform represents a modern approach where students can confidentially
                  seek support, file complaints, and access resources without barriers. SafeSpace also functions as an
                  educational hub, helping students understand their rights and responsibilities, and empowering
                  students to recognize their rights and responsibilities.
                </p>
                <p>
                  The initiative is directly aligned with the Protection Against Harassment of Women at the Workplace
                  Act (2010), as well as the Higher Education Commission's (HEC) policies on harassment prevention. By
                  embedding these legal frameworks into a user-friendly digital platform, SafeSpace ensures compliance
                  with the law and a student-centered experience that emphasizes safety, fairness, and accessibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 text-center mb-16 flex items-center justify-center"
          >
            <Users className="w-10 h-10 text-blue-600 mr-4" />
            Team Behind SafeSpace
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Team Member 1 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center p-8 shadow-xl border-0 bg-white hover:shadow-2xl transition-shadow duration-300">
                <CardContent>
                  <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden shadow-lg">
                    <Image
                      src="/images/director-portrait.jpg"
                      alt="Prof. Dr. Naeem Aslam Channa"
                      width={160}
                      height={160}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Prof. Dr. Naeem Aslam Channa</h3>
                  <p className="text-sm text-blue-600 font-medium mb-1">Director</p>
                  <p className="text-sm text-gray-600 mb-4">Institute of Biochemistry</p>
                  <div className="flex items-center justify-center text-sm text-gray-500">
                    <Mail className="w-4 h-4 mr-2" />
                    <span className="break-all">drnaeemaslamchanna@usindh.edu.pk</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Team Member 2 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="text-center p-8 shadow-xl border-0 bg-white hover:shadow-2xl transition-shadow duration-300">
                <CardContent>
                  <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden shadow-lg">
                    <Image
                      src="/images/director-portrait.jpg"
                      alt="Prof. Dr. Mehak Bibi Qureshi"
                      width={160}
                      height={160}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Prof. Dr. Mehak Bibi Qureshi</h3>
                  <p className="text-sm text-blue-600 font-medium mb-1">Director</p>
                  <p className="text-sm text-gray-600 mb-4">Institute of Gender Studies</p>
                  <div className="flex items-center justify-center text-sm text-gray-500">
                    <Mail className="w-4 h-4 mr-2" />
                    <span className="break-all">mehakqureshi@usindh.edu.pk</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Team Member 3 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="text-center p-8 shadow-xl border-0 bg-white hover:shadow-2xl transition-shadow duration-300">
                <CardContent>
                  <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden shadow-lg">
                    <Image
                      src="/images/director-portrait.jpg"
                      alt="Prof. Dr. Mushtaque Ali Jariko"
                      width={160}
                      height={160}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Prof. Dr. Mushtaque Ali Jariko</h3>
                  <p className="text-sm text-blue-600 font-medium mb-1">Registrar</p>
                  <p className="text-sm text-gray-600 mb-4">University Administration</p>
                  <div className="flex items-center justify-center text-sm text-gray-500">
                    <Mail className="w-4 h-4 mr-2" />
                    <span className="break-all">registrar@usindh.edu.pk</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center shadow-2xl">
                  <Scale className="w-32 h-32 text-blue-600" />
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-8 flex items-center">
                <Scale className="w-10 h-10 text-blue-600 mr-4" />
                Our Commitment and Use of Law
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                SafeSpace is not just a reporting system; it is a bridge between students and the protections guaranteed
                by law. The University uses the law as a foundation for justice.
              </p>

              <ul className="space-y-4 text-gray-700">
                {[
                  "Handle every report according to due legal process.",
                  "Protect students under both national and university-level policies.",
                  "Promote awareness so students can understand their rights and protections.",
                  "Ensure all proceedings are managed with confidentiality and fairness.",
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start"
                  >
                    <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                    <span className="text-lg">{item}</span>
                  </motion.li>
                ))}
              </ul>

              <p className="text-lg text-gray-700 leading-relaxed mt-8">
                By integrating legal safeguards into a user-friendly digital platform, the university strengthens its
                promise to provide harassment-free environment where every student can pursue their education with
                dignity and peace of mind.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
