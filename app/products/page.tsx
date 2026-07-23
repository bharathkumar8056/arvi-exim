import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Leaf, Droplet, Zap, Heart, Instagram } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { WhatsAppButton } from '@/components/whatsapp-button'


const products = [
  {
    id: 'browntop-millet',
    name: 'Browntop Millet',
    category: 'Semi-Polished',
    image: '/images/browntop-millet.png',
    description: 'High-quality browntop millet, nutrient-rich and versatile.',
    benefits: ['High in fiber', 'Rich in antioxidants', 'Gluten-free', 'Easy to digest'],
    nutritionHighlights: ['Protein', 'Magnesium', 'Phosphorus', 'Fiber'],
    uses: ['Porridge', 'Rice substitute', 'Flour', 'Breakfast cereal'],
    color: 'Brown with reddish tones'
  },
  {
    id: 'proso-millet',
    name: 'Proso Millet',
    category: 'Premium',
    image: '/images/proso-millet.png',
    description: 'Sweet and mild tasting proso millet, excellent for culinary uses.',
    benefits: ['Mild flavor', 'High protein', 'Energy boosting', 'Cholesterol-free'],
    nutritionHighlights: ['Protein', 'B Vitamins', 'Iron', 'Magnesium'],
    uses: ['Rice dishes', 'Pilaf', 'Soups', 'Baked goods'],
    color: 'White and golden varieties'
  },
  {
    id: 'foxtail-millet-unp',
    name: 'Foxtail Millet (UnPolished)',
    category: 'UnPolished',
    image: '/images/foxtail-millet.png',
    description: 'Finger-like seed heads, packed with nutrients in unpolished form.',
    benefits: ['Maximum nutrition', 'Low glycemic index', 'Improves digestion', 'Heart-healthy'],
    nutritionHighlights: ['Fiber', 'Minerals', 'Antioxidants', 'B Vitamins'],
    uses: ['Whole grain meals', 'Salads', 'Porridge', 'Grinding into flour'],
    color: 'Golden yellow'
  },
  {
    id: 'little-millet-unp',
    name: 'Little Millet (UnPolished)',
    category: 'UnPolished',
    image: '/images/little-millet-unp.png',
    description: 'Tiny nutritious grains in unpolished form, maximum health benefits.',
    benefits: ['Mineral-rich', 'Supports digestion', 'Low calorie', 'Energy dense'],
    nutritionHighlights: ['Iron', 'Zinc', 'Copper', 'Fiber'],
    uses: ['Whole grain porridge', 'Flour making', 'Soups', 'Sprouting'],
    color: 'Cream to pale yellow'
  },
  {
    id: 'little-millet-semi',
    name: 'Little Millet (Semi-Polished)',
    category: 'Semi-Polished',
    image: '/images/little-millet.png',
    description: 'Perfectly balanced little millet with semi-polished finish.',
    benefits: ['Good nutrition', 'Light texture', 'Easy to cook', 'Mild flavor'],
    nutritionHighlights: ['Iron', 'Zinc', 'Proteins', 'Minerals'],
    uses: ['Rice substitute', 'Breakfast porridge', 'Baking', 'Khichdi'],
    color: 'Light golden'
  },
  {
    id: 'barnyard-millet-unp',
    name: 'Barnyard Millet (UnPolished)',
    category: 'UnPolished',
    image: '/images/barnyard-millet-unp.png',
    description: 'Ancient grain variety in unpolished form, highly nutritious.',
    benefits: ['Gluten-free', 'Anti-inflammatory', 'Low in calories', 'High fiber'],
    nutritionHighlights: ['Phosphorus', 'Manganese', 'Fiber', 'Carbohydrates'],
    uses: ['Whole grain meals', 'Sprouting', 'Flour', 'Breakfast cereals'],
    color: 'Brown and cream'
  },
  {
    id: 'barnyard-millet-semi',
    name: 'Barnyard Millet (Semi-Polished)',
    category: 'Semi-Polished',
    image: '/images/barnyard-millet.png',
    description: 'Premium semi-polished barnyard millet for everyday use.',
    benefits: ['Quick cooking', 'Great taste', 'Nutritious', 'Versatile'],
    nutritionHighlights: ['Manganese', 'Magnesium', 'Phosphorus', 'Protein'],
    uses: ['Pilaf', 'Risotto style', 'Side dishes', 'Salad base'],
    color: 'Golden brown'
  },
  {
    id: 'kodo-millet-unp',
    name: 'Kodo Millet (UnPolished)',
    category: 'UnPolished',
    image: '/images/kodo-millet-unp.png',
    description: 'Dark nutritious grains in unpolished form for maximum benefits.',
    benefits: ['Highest fiber', 'Excellent for diabetes', 'Rich in antioxidants', 'Detoxifying'],
    nutritionHighlights: ['Fiber', 'Antioxidants', 'Calcium', 'Iron'],
    uses: ['Therapeutic meals', 'Flour', 'Sprouting', 'Whole grain cooking'],
    color: 'Dark brown'
  },
  {
    id: 'kodo-millet-semi',
    name: 'Kodo Millet (Semi-Polished)',
    category: 'Semi-Polished',
    image: '/images/kodo-millet.png',
    description: 'Premium kodo millet with balanced nutrition and taste.',
    benefits: ['Diabetes friendly', 'High fiber', 'Weight management', 'Rich minerals'],
    nutritionHighlights: ['Fiber', 'Calcium', 'Iron', 'Magnesium'],
    uses: ['Everyday meals', 'Rice replacement', 'Upma', 'Khichdi'],
    color: 'Brown'
  },
  {
    id: 'country-millet',
    name: 'Country Millet (Desi)',
    category: 'Traditional',
    image: '/images/country-millet.png',
    description: 'Traditional country millet variety, time-tested and trusted.',
    benefits: ['Traditional superfood', 'Budget-friendly', 'Sustaining energy', 'Cultural staple'],
    nutritionHighlights: ['Carbohydrates', 'Minerals', 'Proteins', 'Fiber'],
    uses: ['Traditional dishes', 'Porridge', 'Flatbreads', 'Festival food'],
    color: 'Golden yellow'
  },
  {
    id: 'pearl-millet-unp',
    name: 'Pearl Millet (UnPolished)',
    category: 'UnPolished',
    image: '/images/pearl-millet-white.png',
    description: 'Spherical grains with maximum nutritional content preserved.',
    benefits: ['High energy', 'Muscle building', 'Bone health', 'Energy sustaining'],
    nutritionHighlights: ['Protein', 'Magnesium', 'Iron', 'Phosphorus'],
    uses: ['Whole grain cooking', 'Flour making', 'Sprouting', 'Meal prep'],
    color: 'White and cream'
  },
  {
    id: 'country-pearl',
    name: 'Country Pearl Millet',
    category: 'Traditional',
    image: '/images/country-pearl-millet.png',
    description: 'Traditional pearl millet with distinctive characteristics.',
    benefits: ['Traditional variety', 'Good nutrition', 'Cooking versatility', 'Authentic taste'],
    nutritionHighlights: ['Protein', 'Minerals', 'Energy', 'Fiber'],
    uses: ['Traditional meals', 'Festival dishes', 'Porridge', 'Baking'],
    color: 'Cream'
  },
  {
    id: 'ragi-millet',
    name: 'Ragi (Finger Millet)',
    category: 'Premium',
    image: '/images/ragi-millet.png',
    description: 'Calcium-rich finger millet, excellent for bone health.',
    benefits: ['Calcium-rich', 'Bone strengthening', 'Muscle support', 'Growth promoting'],
    nutritionHighlights: ['Calcium', 'Protein', 'Fiber', 'Iron'],
    uses: ['Porridge (ragi kanji)', 'Flour (ragi maida)', 'Cookies', 'Fermented drinks'],
    color: 'Brown and red varieties'
  },
  {
    id: 'white-sorghum-unp',
    name: 'White Sorghum (UnPolished)',
    category: 'UnPolished',
    image: '/images/white-sorghum.png',
    description: 'White sorghum in unpolished form for complete nutrition.',
    benefits: ['Gluten-free', 'Antioxidant-rich', 'Blood sugar friendly', 'Nutrient dense'],
    nutritionHighlights: ['Tannins', 'Antioxidants', 'Fiber', 'Minerals'],
    uses: ['Flour', 'Syrup making', 'Whole grain', 'Animal feed'],
    color: 'White'
  },
  {
    id: 'red-sorghum',
    name: 'Red Sorghum',
    category: 'Premium',
    image: '/images/red-sorghum.png',
    description: 'Antioxidant-rich red sorghum with potent health benefits.',
    benefits: ['High antioxidants', 'Heart healthy', 'Anti-inflammatory', 'Disease prevention'],
    nutritionHighlights: ['Polyphenols', 'Antioxidants', 'Fiber', 'Minerals'],
    uses: ['Health drinks', 'Flour blends', 'Specialty foods', 'Syrup'],
    color: 'Red'
  }
]

export default function Products() {
  return (
    <main className="w-full">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative w-full h-[70vh] overflow-hidden bg-black mt-16">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-premium.png"
            alt="Our Products"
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
                Our Premium Varieties
              </h1>
              <p className="text-xl text-gray-300">
                Explore our complete range of 15 premium millet varieties, each carefully sourced and processed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Our Millets?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-10">
            <div className="flex flex-col items-center">
              <Leaf className="w-12 h-12 text-amber-600 mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">100% Natural</h3>
              <p className="text-gray-600">No additives, preservatives, or chemicals</p>
            </div>
            <div className="flex flex-col items-center">
              <Heart className="w-12 h-12 text-amber-600 mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">15+ Varieties</h3>
              <p className="text-gray-600">Premium selection from polished to unpolished</p>
            </div>
            <div className="flex flex-col items-center">
              <Zap className="w-12 h-12 text-amber-600 mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Sustainably Sourced</h3>
              <p className="text-gray-600">Direct from trusted farmers with care</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">All Millet Varieties</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Premium quality semi-polished and unpolished millets sourced directly from trusted farmers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group"
              >
                <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-amber-400 h-full">
                  <div className="relative h-64 overflow-hidden bg-gray-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-amber-400 text-black px-3 py-1 rounded-full text-sm font-semibold">
                      {product.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-amber-600 font-semibold">Color: {product.color}</span>
                      <ChevronRight className="w-5 h-5 text-amber-600 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>



      {/* Bulk Orders Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Bulk Orders & Wholesale</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Looking for bulk quantities? We offer competitive wholesale pricing with flexible delivery options.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              { weight: '500g', desc: 'Small packs' },
              { weight: '1kg', desc: 'Standard pack' },
              { weight: '5kg', desc: 'Family pack' },
              { weight: 'Custom', desc: 'Bulk orders' }
            ].map((pkg, idx) => (
              <div key={idx} className="bg-gray-800 p-8 rounded-lg text-center hover:bg-gray-700 transition-colors">
                <div className="text-3xl font-bold text-amber-400 mb-2">{pkg.weight}</div>
                <p className="text-gray-400">{pkg.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://wa.me/8778032747?text=Hi, I'm interested in bulk orders"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-amber-400 hover:bg-amber-500 text-black font-bold rounded-lg transition-colors"
            >
              Contact for Wholesale
            </a>
          </div>
        </div>
      </section>



      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-400 to-amber-500">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Ready to Order?</h2>
          <p className="text-lg text-white/95 mb-8">
            Choose any variety from our premium collection. We deliver fresh, quality millets to your doorstep.
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <a
              href="https://wa.me/8778032747?text=Hi ARVI EXIM, I'd like to place an order"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white text-amber-600 font-bold rounded-lg hover:bg-gray-50 transition-colors"
            >
              WhatsApp Order
            </a>
            <Link
              href="/contact"
              className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors"
            >
              Contact Us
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
