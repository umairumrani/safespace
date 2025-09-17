"use client"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { AlertTriangle, Users, MessageSquare, Shield, Eye, ChevronRight } from "lucide-react"

export default function AwarenessPage() {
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
            <AlertTriangle className="w-12 h-12 mr-4 text-orange-300" />
            Harassment Awareness
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-blue-100"
          >
            Comprehensive guides and information to help you understand your options
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-8 flex items-center">
                <MessageSquare className="w-10 h-10 text-red-600 mr-4" />
                What Is Harassment?
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                Harassment involves unwanted behavior that offends, threatens, demeans, or intimidates another person.
                It can take many forms and may occur in person, online, or through any form of communication.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="w-96 h-80 bg-gradient-to-br from-red-100 to-orange-100 rounded-2xl flex items-center justify-center shadow-2xl">
                  <div className="text-center">
                    <AlertTriangle className="w-24 h-24 text-red-500 mx-auto mb-4" />
                    <div className="w-16 h-16 bg-gray-800 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <div className="w-8 h-8 bg-white rounded-full"></div>
                    </div>
                    <div className="flex justify-center space-x-2">
                      <div className="w-3 h-8 bg-gray-300 rounded"></div>
                      <div className="w-3 h-6 bg-gray-400 rounded"></div>
                      <div className="w-3 h-4 bg-gray-500 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6 flex items-center justify-center">
              <Users className="w-10 h-10 text-blue-600 mr-4" />
              Who Can Experience Sexual Harassment?
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
              Sexual harassment isn't limited to a specific group. It can happen to anyone. It can directly affect a
              person, or impact them indirectly through what they see or hear.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Direct Targets */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 h-full shadow-xl border-0 bg-white">
                <CardContent>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Shield className="w-8 h-8 text-red-600 mr-3" />
                    Direct Targets
                  </h3>
                  <div className="space-y-6">
                    {[
                      {
                        title: "Students",
                        desc: "Inside the classroom, during campus activities, or in online spaces.",
                      },
                      { title: "Employees", desc: "Faculty, administrative staff, and support workers." },
                      {
                        title: "Volunteers & Interns",
                        desc: "Even short-term roles deserve a safe, respectful space.",
                      },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start"
                      >
                        <div className="w-3 h-3 bg-red-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                        <div>
                          <span className="font-semibold text-gray-900">{item.title}:</span>
                          <span className="text-gray-700 ml-2">{item.desc}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Indirect Targets */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 h-full shadow-xl border-0 bg-white">
                <CardContent>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Eye className="w-8 h-8 text-orange-600 mr-3" />
                    Indirect Targets
                  </h3>
                  <div className="space-y-6">
                    {[
                      {
                        title: "Bystanders",
                        desc: "Those present during the incident, even if not directly involved.",
                      },
                      { title: "Witnesses", desc: "Anyone who observes or learns about the harassment." },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start"
                      >
                        <div className="w-3 h-3 bg-orange-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                        <div>
                          <span className="font-semibold text-gray-900">{item.title}:</span>
                          <span className="text-gray-700 ml-2">{item.desc}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Types of Harassment</h2>
            <p className="text-xl text-gray-700 leading-relaxed max-w-5xl mx-auto">
              Harassment isn't always obvious — it can be verbal, physical, digital, or even disguised as jokes or bias.
              From subtle prejudice to direct threats, it takes many forms that can harm our community. Understanding
              these types is the first step to recognizing, preventing, and addressing them.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Sexual Harassment",
                desc: "Inappropriate sexual comments, gestures, unwanted advances, physical contact, or sharing sexual material without consent.",
                color: "from-blue-600 to-blue-500",
                delay: 0.1,
              },
              {
                title: "Threats",
                desc: "Using fear, intimidation, or the threat of negative consequences such as failing grades, job loss, or social harm to pressure someone into compliance.",
                color: "from-red-600 to-red-500",
                delay: 0.2,
              },
              {
                title: "Offering Benefits",
                desc: "Promising rewards, grades, promotions, or special treatment in exchange for inappropriate actions or personal favors. This creates an unfair and coercive situation.",
                color: "from-green-600 to-green-500",
                delay: 0.3,
              },
              {
                title: "Digital/Online",
                desc: "Digital / Online Harassment through technology: cyberbullying, threatening messages, sharing private information without consent.",
                color: "from-teal-600 to-teal-500",
                delay: 0.4,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: item.delay }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <Card
                  className={`bg-gradient-to-br ${item.color} text-white h-full shadow-2xl border-0 hover:shadow-3xl transition-all duration-300`}
                >
                  <CardContent className="p-8 h-full flex flex-col">
                    <h3 className="text-2xl font-bold mb-6">{item.title}</h3>
                    <p className="text-sm leading-relaxed flex-grow opacity-90">{item.desc}</p>
                    <ChevronRight className="w-6 h-6 mt-4 opacity-70" />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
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
                <div className="w-96 h-80 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center shadow-2xl">
                  <div className="text-center">
                    <MessageSquare className="w-24 h-24 text-blue-600 mx-auto mb-6" />
                    <div className="flex justify-center space-x-3">
                      <div className="w-4 h-4 bg-blue-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-4 h-4 bg-blue-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-4 h-4 bg-blue-600 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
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
                <MessageSquare className="w-10 h-10 text-blue-600 mr-4" />
                Why Speaking Up Matters?
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                Harassment can deeply affect a person's emotional, mental, and academic wellbeing. By speaking up,
                you're not only protecting yourself - you're helping to build a safer, more respectful community for
                everyone. We understand that coming forward can be difficult. That's why our reporting system is
                designed to be simple, secure, and supportive. Whether you've experienced harassment yourself or
                witnessed it happening to someone else, we encourage you to report it.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
