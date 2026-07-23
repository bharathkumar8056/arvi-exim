'use client'

import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import Link from 'next/link'
import { useState } from 'react'
import { Instagram } from 'lucide-react'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Create mailto link
    const mailtoLink = `mailto:chkeerthiveera@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
    )}`
    
    // Open default email client
    window.location.href = mailtoLink
    
    // Show success message
    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-foreground/80 max-w-3xl">
            We&apos;d love to hear from you. Whether you have questions about our products or want to discuss bulk orders, our team is ready to help.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            <div className="bg-card p-8 rounded-xl border border-border text-center">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Phone className="text-primary" size={24} />
                </div>
              </div>
              <h3 className="font-bold text-foreground mb-2">Phone</h3>
              <a href="tel:8778032747" className="text-primary hover:underline">
                8778032747
              </a>
            </div>

            <div className="bg-card p-8 rounded-xl border border-border text-center">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Mail className="text-primary" size={24} />
                </div>
              </div>
              <h3 className="font-bold text-foreground mb-2">Email</h3>
              <a href="mailto:chkeerthiveera@gmail.com" className="text-primary hover:underline">
                chkeerthiveera@gmail.com
              </a>
            </div>

            <div className="bg-card p-8 rounded-xl border border-border text-center">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <MapPin className="text-primary" size={24} />
                </div>
              </div>
              <h3 className="font-bold text-foreground mb-2">Address</h3>
              <p className="text-foreground/70 text-sm">
                No 21, Balaji Illam<br />
                Saidapet, Chennai<br />
                600015
              </p>
            </div>

            <div className="bg-card p-8 rounded-xl border border-border text-center">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Clock className="text-primary" size={24} />
                </div>
              </div>
              <h3 className="font-bold text-foreground mb-2">Response Time</h3>
              <p className="text-foreground/70 text-sm">
                We respond within<br />
                24 hours
              </p>
            </div>
          </div>

          {/* WhatsApp Option */}
          <div className="bg-green-50 border-2 border-green-200 rounded-xl p-8 text-center mb-16">
            <h3 className="text-2xl font-bold text-green-900 mb-4">Quick Chat on WhatsApp</h3>
            <p className="text-green-800 mb-6">Get instant responses to your questions about our products and orders</p>
            <a href="https://wa.me/8778032747?text=Hi%20ARVI%20EXIM%2C%20I%20would%20like%20to%20inquire%20about%20your%20products." target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white">
                Chat on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Send us a Message</h2>
            <p className="text-foreground/70">Fill out the form below and we&apos;ll get back to you as soon as possible</p>
          </div>

          {submitted && (
            <div className="mb-8 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
              <p className="font-semibold">Thank you for your message!</p>
              <p>Your email client should open. If it doesn&apos;t, please send your message directly to chkeerthiveera@gmail.com</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-card p-8 rounded-xl border border-border shadow-lg space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                  Full Name *
                </label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className="w-full border-border bg-background"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                  Email Address *
                </label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="w-full border-border bg-background"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                  Phone Number
                </label>
                <Input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  className="w-full border-border bg-background"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-foreground mb-2">
                  Subject *
                </label>
                <Input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="How can we help?"
                  className="w-full border-border bg-background"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                Message *
              </label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Please tell us more about your inquiry..."
                rows={6}
                className="w-full border-border bg-background resize-none"
              />
            </div>

            <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Send Message
            </Button>

            <p className="text-xs text-foreground/60 text-center">
              We respect your privacy. Your information will only be used to respond to your inquiry.
            </p>
          </form>
        </div>
      </section>

      {/* Additional Contact Methods */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Other Ways to Connect</h2>
            <p className="text-foreground/70">Choose the method that works best for you</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-xl border border-border text-center">
              <h3 className="text-xl font-bold text-foreground mb-4">Business Inquiries</h3>
              <p className="text-foreground/70 mb-6">
                For wholesale orders, supply agreements, and B2B partnerships
              </p>
              <a href="mailto:chkeerthiveera@gmail.com?subject=Business%20Inquiry">
                <Button variant="outline" className="w-full">
                  Email Us
                </Button>
              </a>
            </div>

            <div className="bg-card p-8 rounded-xl border border-border text-center">
              <h3 className="text-xl font-bold text-foreground mb-4">Quick Support</h3>
              <p className="text-foreground/70 mb-6">
                For immediate responses about products and orders
              </p>
              <a href="tel:8778032747">
                <Button variant="outline" className="w-full">
                  Call Us
                </Button>
              </a>
            </div>

            <div className="bg-card p-8 rounded-xl border border-border text-center">
              <h3 className="text-xl font-bold text-foreground mb-4">WhatsApp Chat</h3>
              <p className="text-foreground/70 mb-6">
                For a quick chat during our business hours
              </p>
              <a href="https://wa.me/8778032747" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full">
                  Message on WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Office Location */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Visit Our Office</h2>
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-foreground mb-2">Address</h4>
                  <p className="text-foreground/80 leading-relaxed">
                    No 21, Balaji Illam<br />
                    Karaneeswarar Koil Street<br />
                    Saidapet, Chennai - 600015<br />
                    India
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-2">Business Hours</h4>
                  <p className="text-foreground/80">
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 4:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-2">Get Directions</h4>
                  <a
                    href="https://maps.google.com/?q=No+21+Balaji+Illam+Karaneeswarar+Koil+Street+Saidapet+Chennai+600015"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline font-semibold"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">Why Visit Us?</h3>
              <ul className="space-y-3">
                {[
                  'View our product samples',
                  'Discuss custom orders',
                  'Learn about bulk pricing',
                  'Meet our team',
                  'Ask product questions',
                  'Place orders in person'
                ].map((reason, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span className="text-foreground/80">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="relative w-20 h-20 mb-4">
                <Image
                  src="/images/arvi-logo1.png"
                  alt="ARVI EXIM Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">ARVI EXIM</h3>
              <p className="text-gray-400">
                Premium supplier of semi-polished millets. Committed to quality, sustainability, and customer satisfaction.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <div className="space-y-2">
                <Link href="/" className="text-gray-400 hover:text-amber-400 transition">Home</Link><br />
                <Link href="/about" className="text-gray-400 hover:text-amber-400 transition">About</Link><br />
                <Link href="/products" className="text-gray-400 hover:text-amber-400 transition">Products</Link><br />
                <Link href="/contact" className="text-gray-400 hover:text-amber-400 transition">Contact</Link>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Contact</h4>
              <div className="space-y-3 text-gray-400">
                <p><strong className="text-white">Email:</strong><br />chkeerthiveera@gmail.com</p>
                <p><strong className="text-white">Phone:</strong><br />8778032747</p>
                <p><strong className="text-white">WhatsApp:</strong><br />8778032747</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Address</h4>
              <p className="text-gray-400 leading-relaxed">
                No 21, Balaji Illam<br />
                Karaneeswarar Koil Street<br />
                Saidapet, Chennai - 600015<br />
                India
              </p>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8">
            <div className="text-center mb-8">
              <h3 className="text-lg font-bold text-white mb-4">ARVI EXIM</h3>
              <p className="text-gray-400 mb-4">
                Developed by <strong className="text-amber-400">BKB Incorporation</strong>
              </p>
              <p className="text-gray-400 mb-6">
                In association with <strong className="text-amber-400">Brandspark</strong>
              </p>
              <div className="flex justify-center gap-6 items-center mb-6">
                <a
                  href="https://www.instagram.com/bkb_incorporation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-amber-400 transition flex items-center gap-2"
                >
                  <Instagram className="w-4 h-4" />
                  BKB Incorporation
                </a>
                <span className="text-gray-600">|</span>
                <a
                  href="https://www.instagram.com/brandsparksm/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-amber-400 transition flex items-center gap-2"
                >
                  <Instagram className="w-4 h-4" />
                  Brandspark
                </a>
              </div>
            </div>
            <div className="text-center text-gray-500 text-sm">
              <p>&copy; 2024 ARVI EXIM. All rights reserved. | Premium Millets Supplier</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
