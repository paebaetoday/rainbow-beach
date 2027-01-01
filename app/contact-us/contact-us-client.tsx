"use client"

import { useEffect, useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import PageHero from "@/components/page-hero"
import { images } from "@/lib/images"

export default function ContactUsClient() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search)
      if (urlParams.get("success") === "true") setIsSuccess(true)
    }
  }, [])

  return (
    <main className="min-h-screen flex flex-col">
      <SiteHeader current="/contact-us" />
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you. Questions about the guide are welcome, but we can't take park bookings."
        image={images.beachfront.src}
        alt={images.beachfront.alt}
      />

      <div className="max-w-7xl mx-auto px-4 py-16 w-full">
        <div className="w-full bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-8 sm:p-12 border border-gray-100">
          <div className="w-20 h-1 bg-rose-500 mb-8 rounded-full" />
          <h2 className="text-3xl font-semibold mb-8 text-gray-800">Send Us a Message</h2>

          {isSuccess ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="bg-green-100 p-4 rounded-full mb-6">
                <CheckCircle2 className="h-16 w-16 text-green-600" />
              </div>
              <h3 className="text-2xl font-medium text-gray-800 mb-3">Message Sent!</h3>
              <p className="text-gray-600 mb-8 text-lg max-w-2xl">Thank you for contacting us. We&apos;ll get back to you as soon as possible.</p>
              <Button onClick={() => setIsSuccess(false)} className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-2.5 text-lg">
                Send Another Message
              </Button>
            </div>
          ) : (
            <form
              action="https://formsubmit.co/leaddigitalinsights@gmail.com"
              method="POST"
              className="space-y-8 max-w-4xl mx-auto"
              onSubmit={() => setIsSubmitting(true)}
            >
              <input type="text" name="_honey" style={{ display: "none" }} />
              <input type="hidden" name="_captcha" value="false" />
              <input
                type="hidden"
                name="_next"
                value={typeof window !== "undefined" ? `${window.location.origin}/contact-us?success=true` : ""}
              />
              <input type="hidden" name="_subject" value="Rainbow Beach Stays contact form" />

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <Input name="name" required maxLength={80} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <Input name="email" type="email" required maxLength={120} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <Input name="subject" required maxLength={150} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <Textarea name="message" required maxLength={4000} rows={7} />
              </div>
              <Button type="submit" disabled={isSubmitting} className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-2.5">
                {isSubmitting ? "Sending…" : "Send Message"}
              </Button>
            </form>
          )}
        </div>
      </div>
      <SiteFooter />
    </main>
  )
}
