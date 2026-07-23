'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Heart, Target, Leaf, Users, Zap, Award, Instagram } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { WhatsAppButton } from '@/components/whatsapp-button'

export default function About() {
  return (
    <main className="w-full">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative w-full h-[70vh] overflow-hidden bg-black">
        <div className="absolute inset-0">
          <Image
            src="/images/millet-farming.png"
            alt="ARVI EXIM"
            fill
            className="object-cover object-center opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
        </div>
        
        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
            <div className="max-w-2xl">
              <h1 className="text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Our Story
              </h1>
              <p className="text-xl text-gray-300">
                Building excellence in agricultural exports since the beginning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">ARVI EXIM</h2>
              <p className="text-lg text-gray-600 mb-4">
                ARVI EXIM is a leading supplier of premium semi-polished millets, committed to delivering excellence in every aspect of our business. With years of industry experience, we've established ourselves as a trusted partner for customers worldwide.
              </p>
              <p className="text-lg text-gray-600 mb-4">
                Our journey began with a simple mission: to provide the highest quality millets while maintaining sustainable practices and supporting local farming communities. Today, we continue to uphold these values in everything we do.
              </p>
              <p className="text-lg text-gray-600">
                We believe in transparency, quality, and building long-term relationships with our customers based on trust and reliability.
              </p>
            </div>
            <div className="relative h-96">
              <Image
                src="/images/hero-premium.png"
                alt="ARVI EXIM Workspace"
                fill
                className="object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Our Mission & Vision</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-lg border-2 border-amber-400 shadow-lg">
              <Target className="w-12 h-12 text-amber-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To deliver premium quality semi-polished millets while maintaining sustainable farming practices, supporting local farmers, and providing exceptional value to our customers worldwide.
              </p>
            </div>

            <div className="bg-white p-10 rounded-lg border-2 border-amber-400 shadow-lg">
              <Heart className="w-12 h-12 text-amber-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted name in premium millet exports, recognized globally for our commitment to quality, sustainability, and customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'Quality First',
                description: 'We never compromise on quality. Every grain is carefully selected and tested to meet the highest standards.'
              },
              {
                icon: Leaf,
                title: 'Sustainability',
                description: 'We are committed to sustainable farming practices that benefit both the environment and farming communities.'
              },
              {
                icon: Target,
                title: 'Transparency',
                description: 'We believe in complete transparency in our operations, pricing, and sourcing practices.'
              },
              {
                icon: Users,
                title: 'Fair Trade',
                description: 'We ensure fair compensation for farmers and maintain ethical practices throughout our supply chain.'
              },
              {
                icon: Zap,
                title: 'Innovation',
                description: 'We continuously improve our processes and embrace modern technology for better quality assurance.'
              },
              {
                icon: Heart,
                title: 'Customer Care',
                description: 'Your satisfaction is our priority. We provide exceptional support and reliable service.'
              }
            ].map((value, idx) => (
              <div key={idx} className="p-8 bg-gradient-to-br from-amber-50 to-white border-2 border-gray-100 rounded-lg hover:border-amber-400 hover:shadow-lg transition-all duration-300">
                <value.icon className="w-12 h-12 text-amber-500 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">What Sets Us Apart</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Why customers and partners choose ARVI EXIM.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Direct Farmer Partnerships',
                description: 'We work directly with farmers, ensuring fair prices and quality from the source.'
              },
              {
                title: 'Rigorous Quality Control',
                description: 'Multiple testing stages and quality checks ensure only the best products reach customers.'
              },
              {
                title: 'State-of-the-art Facilities',
                description: 'Modern cleaning, sorting, and packaging facilities maintain product quality and hygiene.'
              },
              {
                title: 'International Compliance',
                description: 'Our products meet international export standards and certifications.'
              },
              {
                title: 'Competitive Pricing',
                description: 'Premium quality at fair prices without compromising on standards.'
              },
              {
                title: 'Reliable Logistics',
                description: 'Efficient supply chain management ensures timely delivery worldwide.'
              },
              {
                title: 'Expert Support',
                description: 'Knowledgeable team ready to assist with bulk orders and custom requirements.'
              },
              {
                title: 'Sustainable Practices',
                description: 'Commitment to environmental sustainability and ethical business practices.'
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '100%', label: 'Sustainably Sourced' },
              { number: '100%', label: 'Natural Quality' },
              { number: '15', label: 'Millet Varieties' },
              { number: 'Global', label: 'Customer Base' }
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-5xl font-bold text-amber-400 mb-2">{stat.number}</div>
                <p className="text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="bg-gradient-to-r from-amber-50 to-white p-12 rounded-lg border-2 border-amber-200 shadow-lg">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Our Commitment to You</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-amber-600 mb-3">Quality Assurance</h3>
                <p className="text-gray-600 mb-4">
                  Every batch undergoes rigorous testing for quality, safety, and nutritional value. We maintain strict standards exceeding international requirements.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-amber-600 mb-3">Customer Support</h3>
                <p className="text-gray-600 mb-4">
                  Our dedicated team is available to assist with inquiries, bulk orders, and custom requirements. Your satisfaction is our priority.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-amber-600 mb-3">Sustainable Sourcing</h3>
                <p className="text-gray-600 mb-4">
                  We support ethical and sustainable farming practices, ensuring fair compensation for farmers and environmental preservation.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-amber-600 mb-3">Reliable Delivery</h3>
                <p className="text-gray-600 mb-4">
                  Efficient logistics network ensures your orders arrive on time and in perfect condition, worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-400 to-amber-500">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Join Our Growing Community</h2>
          <p className="text-lg text-white/95 mb-8">
            Experience premium quality millets. Connect with us today for wholesale, bulk orders, or to learn more about our products.
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-amber-600 font-bold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Get In Touch
            </Link>
            <Link
              href="/products"
              className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors flex items-center gap-2"
            >
              Explore Products <ChevronRight className="w-4 h-4" />
            </Link>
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
