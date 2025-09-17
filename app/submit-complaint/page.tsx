"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { motion } from "framer-motion"
import { Paperclip, FileText, User, Users, Shield, AlertCircle, CheckCircle } from "lucide-react"

export default function SubmitComplaintPage() {
  const [formData, setFormData] = useState({
    // Complainant's Information
    complainantName: "",
    mailingAddress: "",
    email: "",
    contactNumber: "",
    userType: "",

    // Respondent's Information
    respondentName: "",
    respondentName2: "",
    dateOfViolation: "",
    natureOfViolation: "",
    conductDetails: "",
    witnessInfo: "",
    requestedAction: "",
    furtherExplanation: "",

    // Acknowledgment
    acknowledgment: false,
  })

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-500 rounded-full flex items-center justify-center shadow-lg">
              <FileText className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Submit a Complaint</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your voice matters. Report harassment incidents safely and confidentially through our secure form.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Card className="shadow-2xl border-0 bg-white">
            <CardContent className="p-12">
              <form onSubmit={handleSubmit} className="space-y-12">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center mr-4">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900">Complainant's Information</h2>
                      <p className="text-gray-600">(the person filing the complaint)</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Label htmlFor="complainantName" className="text-base font-semibold text-gray-700 mb-3 block">
                        Full Name *
                      </Label>
                      <Input
                        id="complainantName"
                        placeholder="Enter your complete name"
                        value={formData.complainantName}
                        onChange={(e) => handleInputChange("complainantName", e.target.value)}
                        className="h-12 text-base border-2 focus:border-blue-500 transition-colors"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      <Label htmlFor="mailingAddress" className="text-base font-semibold text-gray-700 mb-3 block">
                        Mailing Address *
                      </Label>
                      <Input
                        id="mailingAddress"
                        placeholder="Enter your complete address"
                        value={formData.mailingAddress}
                        onChange={(e) => handleInputChange("mailingAddress", e.target.value)}
                        className="h-12 text-base border-2 focus:border-blue-500 transition-colors"
                      />
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                      >
                        <Label htmlFor="email" className="text-base font-semibold text-gray-700 mb-3 block">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          className="h-12 text-base border-2 focus:border-blue-500 transition-colors"
                        />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <Label htmlFor="contactNumber" className="text-base font-semibold text-gray-700 mb-3 block">
                          Contact Number *
                        </Label>
                        <Input
                          id="contactNumber"
                          placeholder="+92 300 1234567"
                          value={formData.contactNumber}
                          onChange={(e) => handleInputChange("contactNumber", e.target.value)}
                          className="h-12 text-base border-2 focus:border-blue-500 transition-colors"
                        />
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                      viewport={{ once: true }}
                    >
                      <Label className="text-base font-semibold text-gray-700 mb-4 block">
                        You are best described as: *
                      </Label>
                      <RadioGroup
                        value={formData.userType}
                        onValueChange={(value) => handleInputChange("userType", value)}
                        className="flex flex-wrap gap-8"
                      >
                        {[
                          { value: "student", label: "Student" },
                          { value: "employee", label: "Employee" },
                          { value: "other", label: "Other" },
                        ].map((option) => (
                          <div key={option.value} className="flex items-center space-x-3">
                            <RadioGroupItem value={option.value} id={option.value} className="w-5 h-5" />
                            <Label htmlFor={option.value} className="text-base font-medium cursor-pointer">
                              {option.label}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </motion.div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="border-t-2 border-gray-100 pt-12"
                >
                  <div className="flex items-center mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-500 rounded-full flex items-center justify-center mr-4">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900">Respondent's Information</h2>
                      <p className="text-gray-600">(the person being reported)</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Label htmlFor="respondentName" className="text-base font-semibold text-gray-700 mb-3 block">
                        Respondent Name *
                      </Label>
                      <Input
                        id="respondentName"
                        placeholder="Enter the name of the accused person"
                        value={formData.respondentName}
                        onChange={(e) => handleInputChange("respondentName", e.target.value)}
                        className="h-12 text-base border-2 focus:border-red-500 transition-colors"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      <Label htmlFor="respondentName2" className="text-base font-semibold text-gray-700 mb-3 block">
                        Additional Respondent (if any)
                      </Label>
                      <Input
                        id="respondentName2"
                        placeholder="Enter additional accused person's name"
                        value={formData.respondentName2}
                        onChange={(e) => handleInputChange("respondentName2", e.target.value)}
                        className="h-12 text-base border-2 focus:border-red-500 transition-colors"
                      />
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                      >
                        <Label htmlFor="dateOfViolation" className="text-base font-semibold text-gray-700 mb-3 block">
                          Date of Violation *
                        </Label>
                        <Input
                          id="dateOfViolation"
                          type="date"
                          value={formData.dateOfViolation}
                          onChange={(e) => handleInputChange("dateOfViolation", e.target.value)}
                          className="h-12 text-base border-2 focus:border-red-500 transition-colors"
                        />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <Label htmlFor="natureOfViolation" className="text-base font-semibold text-gray-700 mb-3 block">
                          Nature of Alleged Violation *
                        </Label>
                        <Input
                          id="natureOfViolation"
                          placeholder="e.g., Verbal harassment, Physical contact"
                          value={formData.natureOfViolation}
                          onChange={(e) => handleInputChange("natureOfViolation", e.target.value)}
                          className="h-12 text-base border-2 focus:border-red-500 transition-colors"
                        />
                      </motion.div>
                    </div>

                    {[
                      {
                        id: "conductDetails",
                        label:
                          "Describe the details of the specific conduct that became the base of the alleged violation:",
                        placeholder: "Please provide detailed information about what happened, when, and where...",
                        delay: 0.5,
                      },
                      {
                        id: "witnessInfo",
                        label: "List the names and contact information of witnesses:",
                        placeholder:
                          "Enter witnesses names and contact information (e.g., John Doe: 03009000000, jane@email.com)",
                        delay: 0.6,
                      },
                      {
                        id: "requestedAction",
                        label: "What action are you requesting to resolve the situation?",
                        placeholder: "Describe the resolution or action you are seeking...",
                        delay: 0.7,
                      },
                      {
                        id: "furtherExplanation",
                        label: "Further detailed explanation of the circumstances:",
                        placeholder: "Provide any additional context or information that may be relevant...",
                        delay: 0.8,
                      },
                    ].map((field) => (
                      <motion.div
                        key={field.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: field.delay }}
                        viewport={{ once: true }}
                      >
                        <Label htmlFor={field.id} className="text-base font-semibold text-gray-700 mb-3 block">
                          {field.label} *
                        </Label>
                        <Textarea
                          id={field.id}
                          placeholder={field.placeholder}
                          value={formData[field.id as keyof typeof formData] as string}
                          onChange={(e) => handleInputChange(field.id, e.target.value)}
                          className="min-h-[120px] text-base border-2 focus:border-red-500 transition-colors resize-none"
                        />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="border-t-2 border-gray-100 pt-12"
                >
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-500 rounded-full flex items-center justify-center mr-4">
                      <Paperclip className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Supporting Documents</h3>
                  </div>
                  <Label className="text-base font-semibold text-gray-700 mb-4 block">
                    Attach copies of documents pertaining to the alleged violation(s):
                  </Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-green-400 transition-colors">
                    <Paperclip className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-lg text-gray-600 mb-4">Drag and drop files here or click to browse</p>
                    <p className="text-sm text-gray-500 mb-6">Supported formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB)</p>
                    <Button
                      variant="outline"
                      className="bg-green-600 text-white hover:bg-green-700 border-green-600 px-8 py-3"
                    >
                      Choose Files
                    </Button>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="border-t-2 border-gray-100 pt-12"
                >
                  <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-8 rounded-2xl border-2 border-orange-200">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-orange-500 rounded-full flex items-center justify-center mr-4">
                        <Shield className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Acknowledgement</h3>
                    </div>
                    <div className="bg-white p-6 rounded-xl mb-6 shadow-sm">
                      <p className="text-base text-gray-700 leading-relaxed">
                        By completing and submitting this form, I am initiating a complaint which I request be
                        investigated according to the process outlined in Protection against Harassment of Women at the
                        workplace Act, 2010. I certify that the information I have provided is true and accurate to the
                        best of my knowledge.
                      </p>
                    </div>

                    <div className="flex items-start space-x-4">
                      <Checkbox
                        id="acknowledgment"
                        checked={formData.acknowledgment}
                        onCheckedChange={(checked) => handleInputChange("acknowledgment", checked as boolean)}
                        className="w-6 h-6 mt-1"
                      />
                      <Label
                        htmlFor="acknowledgment"
                        className="text-base text-gray-700 leading-relaxed cursor-pointer"
                      >
                        I acknowledge and agree to the terms stated above, and I understand that providing false
                        information may result in disciplinary action.
                      </Label>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="text-center pt-8"
                >
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      type="submit"
                      className={`px-12 py-4 text-lg font-semibold rounded-xl shadow-lg transition-all duration-300 ${
                        formData.acknowledgment
                          ? "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }`}
                      disabled={!formData.acknowledgment}
                    >
                      {formData.acknowledgment ? (
                        <span className="flex items-center">
                          <CheckCircle className="w-6 h-6 mr-3" />
                          Submit Complaint
                        </span>
                      ) : (
                        <span className="flex items-center">
                          <AlertCircle className="w-6 h-6 mr-3" />
                          Please Accept Terms
                        </span>
                      )}
                    </Button>
                  </motion.div>
                  <p className="text-sm text-gray-500 mt-4">
                    Your complaint will be handled confidentially and investigated promptly.
                  </p>
                </motion.div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
