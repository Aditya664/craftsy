'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, Palette, MessageCircle, Gift, Coffee, Shirt, Crown } from 'lucide-react';
import { contactConfig } from '@/lib/config';
import dynamic from 'next/dynamic';

// Dynamically import Scene components to avoid SSR issues
const Scene3D = dynamic(() => import('@/components/Scene3D'), { ssr: false });

export default function Home() {
  const [shirtColor, setShirtColor] = useState('#ffffff');
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-left z-10 lg:pr-8"
            >
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-5 py-2.5 mb-8 border border-gray-100 shadow-sm"
              >
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <span className="text-sm font-semibold text-gray-700">Crafted with your touch</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-none tracking-tight"
              >
                <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Craftsy</span>
                <span className="block text-gray-900">
                  Your Style,<br />Your Story
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-600 mb-6 max-w-xl leading-relaxed"
              >
                Create custom T-shirts and mugs that tell your unique story. 
                <span className="font-semibold text-gray-900">Premium quality</span>, endless possibilities.
              </motion.p>

              {/* Pricing Badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="inline-flex items-center space-x-2 mb-10"
              >
                <div className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-lg font-bold text-lg">
                  Starting at ₹399
                </div>
                <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-semibold text-sm">
                  Free delivery on orders over ₹1,500
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 mb-8"
              >
                <Link href="/#products" className="w-full sm:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-10 py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-2xl font-bold text-lg shadow-2xl transition-all flex items-center justify-center space-x-3 group"
                  >
                    <Gift className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    <span>Shop Now</span>
                  </motion.button>
                </Link>

                <Link href="/designer3d" className="w-full sm:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-10 py-5 bg-white text-gray-800 rounded-2xl font-bold text-lg border-2 border-gray-200 hover:border-purple-500 hover:bg-purple-50 transition-all flex items-center justify-center space-x-3 shadow-lg"
                  >
                    <Palette className="w-6 h-6 text-purple-600" />
                    <span>Customize Your Own</span>
                  </motion.button>
                </Link>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-gray-200"
              >
                <div className="text-center">
                  <div className="text-3xl font-black text-gray-900">5000+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-gray-900">4.9★</div>
                  <div className="text-sm text-gray-600">Average Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-gray-900">24h</div>
                  <div className="text-sm text-gray-600">Fast Production</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-gray-900">100%</div>
                  <div className="text-sm text-gray-600">Quality Guarantee</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Content - Premium 3D T-Shirt Display */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: -20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.3, type: "spring", bounce: 0.3 }}
              className="relative h-[550px] lg:h-[700px] flex items-center justify-center"
            >
              {/* Animated gradient orbs - reduced for performance */}
              <div className="absolute top-20 -left-20 w-72 h-72 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
              <div className="absolute -bottom-20 right-0 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
              
              {/* Main 3D Canvas Container */}
              <div className="relative h-full w-full">
                {/* Glass morphism frame */}
                <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/20 shadow-2xl" />
                
                {/* Decorative corner elements */}
                <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-blue-500/50 rounded-tl-2xl" />
                <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-purple-500/50 rounded-tr-2xl" />
                <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-green-500/50 rounded-bl-2xl" />
                <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-pink-500/50 rounded-br-2xl" />
                
                {/* 3D Canvas with enhanced background */}
                <div className="relative h-full w-full rounded-3xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-gray-900 to-black" />
                  
                  {/* Radial gradient spotlight */}
                  <div className="absolute inset-0 bg-radial-gradient opacity-40" style={{
                    background: 'radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 70%)'
                  }} />
                  
                  <Scene3D 
                    key="home-tshirt-scene"
                    shirtColor={shirtColor}
                    autoRotate={false}
                    enableControls={true}
                  />
                </div>
                
                {/* Premium Badges - Top Left */}
                <div className="absolute top-6 left-6 flex flex-col space-y-2">
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl px-4 py-2.5 font-bold text-sm shadow-xl border border-white/20"
                  >
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                      <span>BEST SELLER</span>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg px-3 py-1.5 text-xs font-semibold shadow-xl border border-white/20"
                  >
                    ✨ With Custom Logo
                  </motion.div>
                </div>
                
                {/* Price Card - Top Right */}
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.9 }}
                  className="absolute top-6 right-6 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-2xl"
                >
                  <div className="text-right">
                    <div className="text-xs text-white/60 mb-1">Starting at</div>
                    <div className="text-2xl font-black text-white mb-0.5">₹399</div>
                    <div className="text-xs text-white/80 line-through">₹699</div>
                  </div>
                </motion.div>
                
                {/* Color Options - Left Side */}
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col space-y-3 bg-white/10 backdrop-blur-xl rounded-2xl p-3 border border-white/20"
                >
                  {['#ffffff', '#1f2937', '#ef4444', '#3b82f6', '#16a34a'].map((col, idx) => (
                    <motion.div
                      key={col}
                      onClick={() => setShirtColor(col)}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className={`w-10 h-10 rounded-xl border-2 cursor-pointer shadow-lg hover:shadow-xl transition-all ${
                        shirtColor === col ? 'border-white ring-2 ring-white' : 'border-white/40'
                      }`}
                      style={{ backgroundColor: col }}
                      title="Change color"
                    />
                  ))}
                </motion.div>
                
                {/* Features - Right Side */}
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.1 }}
                  className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col space-y-3"
                >
                  {[
                    { icon: '✓', label: '100% Cotton' },
                    { icon: '✓', label: 'Premium Print' },
                    { icon: '✓', label: 'Fast Delivery' },
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 1.2 + idx * 0.1 }}
                      className="bg-white/10 backdrop-blur-xl rounded-xl px-4 py-2.5 border border-white/20 text-white text-sm font-medium whitespace-nowrap"
                    >
                      <span className="text-green-400 mr-2">{item.icon}</span>
                      {item.label}
                    </motion.div>
                  ))}
                </motion.div>
                
                {/* CTA Button - Bottom Center */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.3 }}
                  className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                >
                  <Link href="/designer3d">
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)" }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-2xl flex items-center space-x-3 group"
                    >
                      <Palette className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      <span>Customize This Design</span>
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        →
                      </motion.span>
                    </motion.button>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Popular Products
            </h2>
            <p className="text-xl text-gray-600">
              Premium quality • Professional printing • Fast India-wide delivery • 100% satisfaction guarantee
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                id: 'tshirt',
                title: 'Premium T-Shirts',
                icon: Shirt,
                color: 'from-blue-500 to-blue-600',
                description: '100% cotton, DTG printing, available in 25+ colors',
                price: '₹399',
                oldPrice: '₹699',
                badge: 'BEST SELLER',
                link: '/designer3d',
              },
              {
                id: 'mug',
                title: 'Custom Mugs',
                icon: Coffee,
                color: 'from-orange-500 to-red-600',
                description: 'Ceramic & steel mugs, high-quality sublimation printing',
                price: '₹349',
                oldPrice: null,
                badge: 'POPULAR',
                link: '#contact',
              },
              {
                id: 'cap',
                title: 'Designer Caps',
                icon: Crown,
                color: 'from-purple-500 to-pink-600',
                description: 'Premium cotton caps, embroidery & printing available',
                price: '₹449',
                oldPrice: null,
                badge: 'NEW',
                link: '#contact',
              },
              {
                id: 'gift',
                title: 'Corporate Gifts',
                icon: Gift,
                color: 'from-green-500 to-teal-600',
                description: 'Bulk orders, corporate branding, festive gift hampers',
                price: '₹1,499',
                oldPrice: '₹2,499',
                badge: 'SAVE 40%',
                link: '#contact',
              },
            ].map((product, index) => {
              const IconComponent = product.icon;
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all relative overflow-hidden group"
                >
                  {/* Badge */}
                  <div className={`absolute top-4 right-4 bg-gradient-to-r ${product.color} text-white px-3 py-1 rounded-full text-xs font-bold`}>
                    {product.badge}
                  </div>
                  
                  <div className={`w-20 h-20 mb-4 bg-gradient-to-br ${product.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2">{product.title}</h3>
                  
                  {/* Price */}
                  <div className="flex items-baseline space-x-2 mb-3">
                    <span className="text-3xl font-black text-gray-900">{product.price}</span>
                    {product.oldPrice && (
                      <span className="text-lg text-gray-400 line-through">{product.oldPrice}</span>
                    )}
                  </div>
                  
                  <p className="text-gray-600 mb-6 min-h-[48px]">{product.description}</p>
                  
                  <Link 
                    href={product.link}
                    className="w-full block"
                  >
                    <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-xl transition-all group-hover:scale-105">
                      {product.id === 'tshirt' ? 'Customize Now' : 'Order Now'}
                    </button>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What We Print
            </h2>
            <p className="text-xl text-gray-600">
              Customize any product with your unique designs
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactConfig.products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer text-center"
              >
                <div className="text-6xl mb-4">{product.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{product.name}</h3>
                <p className="text-gray-600 mb-4">
                  {product.id === 'tshirt' && 'Custom T-shirt printing with your designs'}
                  {product.id === 'mug' && 'Personalized coffee mugs for gifts or business'}
                  {product.id === 'cap' && 'Custom caps and hats with your logo'}
                  {product.id === 'gift' && 'Unique personalized gifts for any occasion'}
                </p>
                <Link href="/designer">
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors">
                    Design Now
                  </button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose {contactConfig.businessName}?
            </h2>
            <p className="text-xl text-gray-600">
              Professional tools, stunning results, easy process
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎨',
                title: 'Interactive Designer',
                description: 'Design all products in real-time with our easy-to-use canvas editor',
              },
              {
                icon: '⚡',
                title: 'Instant Preview',
                description: 'See your design exactly as it will look on the final product',
              },
              {
                icon: '🚀',
                title: 'Fast Turnaround',
                description: 'Quick production and delivery for all your custom printing needs',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Bring Your Ideas to Life
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Interested in custom mugs, caps, or bulk gifting solutions? Contact us on WhatsApp 
              and we'll help you create the perfect custom products for your needs.
            </p>
            <motion.a
              href={`https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent('Hello! I\'m interested in your custom printing services. Can you provide more information about your products and pricing?')}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-3 px-8 py-4 bg-green-600 text-white rounded-full font-semibold text-lg shadow-lg hover:bg-green-700 transition-all"
            >
              <MessageCircle className="w-6 h-6" />
              <span>Chat with Us on WhatsApp</span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Ready to Create Something Amazing?
            </h2>
            <p className="text-xl text-blue-100">
              Start designing your custom products today. T-Shirts, Mugs, Caps & More!
            </p>
            <Link href="/designer3d">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-blue-600 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
              >
                Start Designing
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
