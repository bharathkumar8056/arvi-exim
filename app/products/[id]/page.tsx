'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Heart, Zap, Leaf, ChevronLeft } from 'lucide-react'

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
    id: 'finger-millet-unp',
    name: 'Finger Millet (UnPolished)',
    category: 'UnPolished',
    image: '/images/ragi-millet.png',
    description: 'Ragi with maximum nutritional value in unpolished form.',
    benefits: ['Calcium-rich', 'High in B vitamins', 'Supports bone health', 'Energy source'],
    nutritionHighlights: ['Calcium', 'Iron', 'Protein', 'B Vitamins'],
    uses: ['Porridge', 'Flour', 'Traditional dishes', 'Baby food'],
    color: 'Dark red to brown'
  },
  {
    id: 'finger-millet-semi',
    name: 'Finger Millet (Semi-Polished)',
    category: 'Semi-Polished',
    image: '/images/ragi-semi.png',
    description: 'Premium finger millet with semi-polished finish for everyday use.',
    benefits: ['Balanced nutrition', 'Easy cooking', 'Mild flavor', 'Versatile'],
    nutritionHighlights: ['Calcium', 'Iron', 'Carbohydrates', 'Minerals'],
    uses: ['Rice alternative', 'Porridge', 'Baking', 'Breakfast cereal'],
    color: 'Reddish-brown'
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
  }
]

export default function ProductDetail() {
  const params = useParams()
  const product = products.find(p => p.id === params.id)

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Product not found</h1>
          <Link href="/products" className="text-amber-600 hover:text-amber-700 font-semibold">
            Back to Products
          </Link>
        </div>
        <WhatsAppButton />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-12">
        <Link
          href="/products"
          className="flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold mb-8 mt-6"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Products
        </Link>

        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 lg:p-12">
            {/* Product Image */}
            <div className="relative h-96 md:h-full min-h-96">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover rounded-lg"
                priority
              />
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <span className="inline-block bg-amber-400 text-black px-4 py-1 rounded-full font-semibold mb-4">
                  {product.category}
                </span>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
                <p className="text-gray-700 text-lg mb-4">{product.description}</p>
                <p className="text-gray-600 text-lg"><strong>Color:</strong> {product.color}</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Heart className="w-6 h-6 text-red-500" />
                  Health Benefits
                </h2>
                <ul className="space-y-2">
                  {product.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-700">
                      <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Zap className="w-6 h-6 text-amber-500" />
                  Nutrition Highlights
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {product.nutritionHighlights.map((nutrient, idx) => (
                    <div key={idx} className="bg-amber-50 p-4 rounded-lg">
                      <p className="text-sm font-semibold text-amber-900">{nutrient}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Leaf className="w-6 h-6 text-green-500" />
                  Common Uses
                </h2>
                <ul className="space-y-2">
                  {product.uses.map((use, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-700">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      {use}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-4 pt-6">
                <a
                  href={`https://wa.me/8778032747?text=I'm interested in ${product.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-4 bg-amber-400 hover:bg-amber-500 text-black font-bold rounded-lg transition-colors text-center text-lg"
                >
                  Order Now on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <WhatsAppButton />
    </div>
  )
}
