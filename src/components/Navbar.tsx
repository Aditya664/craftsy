'use client';

import Link from 'next/link';
import { MessageCircle, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { contactConfig } from '@/lib/config';

export default function Navbar() {
  const { phoneNumber, email, whatsappNumber } = contactConfig;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col"
            >
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {contactConfig.businessName}
              </span>
              <span className="text-xs text-gray-500 hidden sm:block">
                {contactConfig.tagline}
              </span>
            </motion.div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link href="/#products" className="text-gray-700 hover:text-blue-600 transition-colors">
              Products
            </Link>
            <Link href="/designer3d" className="text-gray-700 hover:text-blue-600 transition-colors">
              Designer
            </Link>
          </div>

          {/* Contact Actions */}
          <div className="flex items-center space-x-2">
            <motion.a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full hover:bg-green-50 transition-colors"
              title="WhatsApp"
            >
              <MessageCircle className="w-5 h-5 text-green-600" />
            </motion.a>

            <motion.a
              href={`mailto:${email}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full hover:bg-blue-50 transition-colors"
              title="Email"
            >
              <Mail className="w-5 h-5 text-blue-600" />
            </motion.a>

            <motion.a
              href={`tel:${phoneNumber}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full hover:bg-purple-50 transition-colors"
              title="Call"
            >
              <Phone className="w-5 h-5 text-purple-600" />
            </motion.a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
