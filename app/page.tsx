'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Leaf, Zap, Shield, Award, Globe, Sprout, Instagram } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { WhatsAppButton } from '@/components/whatsapp-button'

export default function Home() {
  return (
    <main className="w-full">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative w-full h-[90vh] overflow-hidden bg-black">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-premium.png"
            alt="ARVI EXIM Premium Millets"
            fill
            className="object-cover object-center opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
        </div>
        
        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 w-full">
            <div className="max-w-2xl">
              <div className="mb-6 flex items-center gap-3">
                <div className="h-1 w-12 bg-amber-400"></div>
                <span className="text-amber-400 text-sm font-semibold tracking-widest">PREMIUM AGRICULTURE</span>
              </div>
              
              <h1 className="text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Pure Quality Millets
                <span className="block text-amber-400">From Farm to Table</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
                Discover the finest semi-polished millets sourced directly from trusted farmers. Premium quality, sustainable practices, and uncompromising standards.
              </p>
              
              <div className="flex gap-4 flex-wrap">
                <Link
                  href="/products"
                  className="px-8 py-4 bg-amber-400 hover:bg-amber-500 text-black font-semibold rounded-lg transition-all duration-300 flex items-center gap-2 group"
                >
                  Explore Products <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 border-2 border-white text-white hover:bg-white/10 font-semibold rounded-lg transition-all duration-300"
                >
                  Get In Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">100%</div>
              <p className="text-gray-700 font-semibold">Pure & Natural</p>
              <p className="text-gray-600 text-sm mt-1">No additives or preservatives</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">Pure Heritage</div>
              <p className="text-gray-700 font-semibold">Traditional Millets</p>
              <p className="text-gray-600 text-sm mt-1">For Modern Nutrition</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">Premium</div>
              <p className="text-gray-700 font-semibold">Quality Assured</p>
              <p className="text-gray-600 text-sm mt-1">Certified and tested</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Why Choose ARVI EXIM</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're committed to delivering excellence in every grain, every time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'Premium Quality',
                description: 'Hand-selected, semi-polished grains meeting international standards with rigorous quality control.'
              },
              {
                icon: Leaf,
                title: 'Sustainable Sourcing',
                description: 'Direct partnerships with ethical farmers practicing sustainable and organic farming methods.'
              },
              {
                icon: Shield,
                title: 'Food Safety',
                description: 'Certified hygiene practices, proper storage facilities, and regular quality testing.'
              },
              {
                icon: Zap,
                title: 'Swift Delivery',
                description: 'Reliable supply chain management ensuring fresh products reach you on time.'
              },
              {
                icon: Globe,
                title: 'Global Standards',
                description: 'Compliant with international export standards and certifications for worldwide customers.'
              },
              {
                icon: Sprout,
                title: 'Nutritious',
                description: 'Packed with essential nutrients, fiber, and minerals for optimal health benefits.'
              }
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="p-8 border-2 border-gray-100 rounded-lg hover:border-amber-400 hover:bg-amber-50 transition-all duration-300 group">
                  <Icon className="w-12 h-12 text-amber-500 mb-4 group-hover:text-amber-600 transition-colors" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center mb-16">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">Featured Varieties</h2>
              <p className="text-gray-600">Explore our premium millet collection</p>
            </div>
            <Link href="/products" className="text-amber-600 hover:text-amber-700 font-semibold flex items-center gap-2">
              View All <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Finger Millets',
                image: '/images/millets-product.png',
                benefits: 'High in calcium & minerals'
              },
              {
                name: 'Pearl Millets',
                image: '/images/premium-packaging.png',
                benefits: 'Rich in protein & fiber'
              },
              {
                name: 'Foxtail Millets',
                image: '/images/millet-farming.png',
                benefits: 'Contains B vitamins'
              }
            ].map((product, idx) => (
              <Link key={idx} href="/products" className="group">
                <div className="relative h-64 mb-4 overflow-hidden rounded-lg bg-gray-200">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">{product.name}</h3>
                <p className="text-amber-600 font-semibold">{product.benefits}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Committed to Excellence</h2>
              <p className="text-lg text-gray-600 mb-4">
                ARVI EXIM is a trusted name in premium agricultural exports. With over two decades of experience, we've built strong relationships with farmers and customers worldwide.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Our mission is simple: deliver the highest quality semi-polished millets while maintaining sustainable practices and supporting local farming communities.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-3 bg-amber-400 hover:bg-amber-500 text-black font-semibold rounded-lg transition-colors"
              >
                Learn More About Us <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative h-96">
              <Image
                src="/images/millet-farming.png"
                alt="ARVI EXIM Farm"
                fill
                className="object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Our Quality Process</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Every grain goes through rigorous testing to ensure premium quality standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Selection', desc: 'Carefully select premium grains from certified farmers' },
              { step: '02', title: 'Cleaning', desc: 'Advanced cleaning and sorting technology removes impurities' },
              { step: '03', title: 'Testing', desc: 'Rigorous laboratory tests ensure quality and safety' },
              { step: '04', title: 'Packaging', desc: 'Hygienic packaging preserves freshness and nutrition' }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="text-5xl font-bold text-amber-400 mb-4 opacity-30">{item.step}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-8 -right-4 text-amber-400 text-2xl">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Why Customers Trust Us</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Building relationships through quality, consistency, and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Direct Sourcing',
                desc: 'We work directly with farmers, eliminating middlemen and ensuring fair prices for both parties.'
              },
              {
                title: 'Quality First',
                desc: 'Every batch undergoes multiple quality checks before leaving our facility.'
              },
              {
                title: 'Customer Support',
                desc: 'Dedicated support team ready to assist with orders, inquiries, and bulk requirements.'
              },
              {
                title: 'Competitive Pricing',
                desc: 'Premium quality at affordable prices without compromising on standards.'
              },
              {
                title: 'Timely Delivery',
                desc: 'Reliable logistics network ensures your orders reach on time, every time.'
              },
              {
                title: 'Certified Safe',
                desc: 'Food safety certifications and regular testing for pesticides, contaminants, and quality.'
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-400 to-amber-500">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Ready to Experience Premium Quality?</h2>
          <p className="text-lg text-white/95 mb-8">
            Contact us today for bulk orders, wholesale inquiries, or to learn more about our products.
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-amber-600 font-bold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Get In Touch
            </Link>
            <a
              href="https://wa.me/8778032747?text=Hi, I'm interested in ARVI EXIM's millets products"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors"
            >
              WhatsApp Us
            </a>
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
